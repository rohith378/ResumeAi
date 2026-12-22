import test from "node:test";
import assert from "node:assert/strict";
import Resume from "../models/Resume.js";
import { updateResume } from "../controllers/resumeController.js";

const id = "000000000000000000000001";
const userId = "000000000000000000000002";
const previous = "https://example.invalid/old.png";
const photo = {
  mimetype: "image/png",
  buffer: Buffer.from("iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAQAAAC1HAwCAAAAC0lEQVR42mNk+A8AAQUBAScY42YAAAAASUVORK5CYII=", "base64"),
};

// Exercise the installed ImageKit SDK and inspect its request without sending a photo.
async function save(t, { file, removeBackground, status = 200, found = true } = {}) {
  const doc = new Resume({ _id: id, userId, personal_info: { image: previous } });
  const write = t.mock.method(doc, "save", async () => doc);
  t.mock.method(Resume, "findOne", async filter => {
    assert.deepEqual(filter, { userId, _id: id });
    return found ? doc : null;
  });
  const key = process.env.IMAGEKIT_PRIVATE_KEY;
  process.env.IMAGEKIT_PRIVATE_KEY = "test-only";
  t.after(() => {
    if (key === undefined) delete process.env.IMAGEKIT_PRIVATE_KEY;
    else process.env.IMAGEKIT_PRIVATE_KEY = key;
  });
  let sent;
  t.mock.method(globalThis, "fetch", async (url, init) => {
    sent = await new Request(url, init).formData();
    return Response.json({ url: "https://example.invalid/new.png" }, { status });
  });
  const result = {
    code: 200,
    status(code) { this.code = code; return this; },
    json(body) { this.body = body; },
  };
  const resumeData = JSON.stringify({ personal_info: { full_name: "Sample" } });
  await updateResume({ file, userId, body: { resumeId: id, resumeData, removeBackground } }, result);
  return { result, sent, writes: write.mock.callCount() };
}

test("saving text preserves the stored photo", async t => {
  const { result, sent, writes } = await save(t);
  assert.equal(result.body.resume.personal_info.image, previous);
  assert.equal(result.body.resume.personal_info.full_name, "Sample");
  assert.equal(sent, undefined);
  assert.equal(writes, 1);
});

for (const remove of [false, true]) {
  test(remove ? "background removal produces a PNG request" : "normal uploads skip background removal", async t => {
    const { result, sent, writes } = await save(t, { file: photo, removeBackground: remove ? "yes" : "no" });
    assert.equal(result.code, 200);
    assert.equal(sent.get("file").size, photo.buffer.length);
    assert.equal(sent.get("transformation"), remove ? JSON.stringify({ pre: "e-bgremove,f-png" }) : null);
    assert.equal(result.body.resume.personal_info.image, "https://example.invalid/new.png");
    assert.equal(writes, 1);
  });
}

test("missing resume never starts an upload", async t => {
  const { result, sent, writes } = await save(t, { file: photo, found: false });
  assert.equal(result.code, 404);
  assert.equal(sent, undefined);
  assert.equal(writes, 0);
});

test("reject invalid content before upload", async t => {
  const { result, sent, writes } = await save(t, { file: { ...photo, buffer: Buffer.from("bad") } });
  assert.equal(result.code, 400);
  assert.equal(sent, undefined);
  assert.equal(writes, 0);
});

test("failed upload leaves the saved resume untouched", async t => {
  const { result, writes } = await save(t, { file: photo, status: 400 });
  assert.equal(result.code, 502);
  assert.equal(writes, 0);
});

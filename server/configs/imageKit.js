import ImageKit, { toFile } from "@imagekit/nodejs";

const extensions = { "image/png": "png", "image/jpeg": "jpg", "image/webp": "webp" };

export function isPhoto({ buffer, mimetype }) {
  if (mimetype === "image/png") return buffer.subarray(0, 8).equals(Buffer.from("89504e470d0a1a0a", "hex"));
  if (mimetype === "image/jpeg") return buffer.subarray(0, 3).equals(Buffer.from("ffd8ff", "hex"));
  return mimetype === "image/webp" && buffer.toString("ascii", 0, 4) === "RIFF"
    && buffer.toString("ascii", 8, 12) === "WEBP";
}

export async function uploadProfilePhoto(image, removeBackground) {
  const client = new ImageKit({ privateKey: process.env.IMAGEKIT_PRIVATE_KEY, maxRetries: 0, timeout: 60000 });
  const name = "resume." + extensions[image.mimetype];
  const result = await client.files.upload({
    file: await toFile(image.buffer, name, { type: image.mimetype }),
    fileName: removeBackground ? "resume.png" : name,
    folder: "user_resumes",
    ...(removeBackground && { transformation: { pre: "e-bgremove,f-png" } }),
  });
  if (!result.url) throw new Error("ImageKit returned no photo URL");
  return result.url;
}

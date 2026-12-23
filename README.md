# Resume Builder

Build and share resumes with React, Express and MongoDB. Groq handles writing assistance, PDF parsing and ATS feedback. ImageKit stores profile photos.

## Resume Studio

Choose a template when starting a draft or importing a PDF. Existing resumes keep their format. In the editor, select **Template** to switch layouts, **Accent color** to adjust highlights and **Save** to keep the changes. On phones, use the section menu and **Preview**.

| Template | Best for |
| --- | --- |
| Studio | A general resume with a clear profile and subtle accents |
| Developer | Grouped technical skills, project bullets and clickable demo links |
| Graduate | Campus applications with education and projects first |
| Professional | Recent job history in reverse chronological order |
| Hybrid | A skills overview followed by employment history |

Classic, Modern, Minimal and Minimal Image are still available. Under **Skills**, add an optional group such as Frontend and a comma-separated list of tools. Put each project achievement on a new line. Use **Additional info** for languages, availability and certifications.

## Run locally

Use Node.js 22.12 or later and a local MongoDB server or an active Atlas cluster.

1. Copy `server/.env.example` to `server/.env` and `client/.env.example` to `client/.env`.
2. Set `MONGODB_URI` and a long, randomly generated `JWT_SECRET`. The app selects the `resume-builder` database. Keep server credentials out of client files and version control.
3. Set `GROQ_API_KEY` for writing, imports and ATS scoring. Set `IMAGEKIT_PRIVATE_KEY` for photo uploads and background removal. Email resets use `EMAIL_USER` and a Gmail app password in `EMAIL_PASS`.
4. Run the following commands in separate terminals.

### Server

```sh
cd server
npm ci
npm start
```

### Client

```sh
cd client
npm ci
npm run dev
```

Open [the local app](http://localhost:5173). On Render, set `CLIENT_URL` to the primary frontend origin for browser access and password reset emails. To keep previous addresses working, list their full origins in `ADDITIONAL_CLIENT_URLS`, separated by commas. Use exact origins without paths or wildcards. Set `VITE_BASE_URL` to the API origin on Vercel before building.

## Photos and PDFs

Select **Minimal Image** to show a profile photo. Choose a JPEG, PNG or WebP file up to 5 MB. Select **Remove background on save** if needed, then save. ImageKit applies removal during the upload. Cancel a pending photo change to return to the existing image.

PDF import requires selectable text. The browser loads the bundled PDF reader on demand. Use **Export PDF** and the browser's Save as PDF destination to export.

## Verification

- In `client`, run `npm run lint -- --max-warnings=0` and `npm run build`.
- In `server`, run `npm test` for template, import and photo regression tests. The tests use simulated providers and do not require service credentials.
- A GET request to the server root returns HTTP 200 when MongoDB is connected. During an outage it returns HTTP 503. The server retries initial connections automatically. If the problem persists, check the Atlas cluster state and the connection string.

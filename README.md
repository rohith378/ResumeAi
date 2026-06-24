# Resume Builder

A full-stack AI-powered resume builder.

## Tech Stack
- **Frontend**: React 19, Vite, TailwindCSS v4, Redux Toolkit, Firebase
- **Backend**: Express 5, MongoDB, JWT
- **AI**: OpenAI gpt-4o-mini
- **Images**: ImageKit
- **Email**: Nodemailer (Gmail)

---

## Setup

### 1. Fill server/.env
| Key | Where to get |
|---|---|
| `MONGODB_URI` | MongoDB Atlas → Connect → Drivers |
| `JWT_SECRET` | Any random long string |
| `OPENAI_API_KEY` | platform.openai.com/api-keys |
| `IMAGEKIT_PRIVATE_KEY` | imagekit.io → Developer → API keys |
| `EMAIL_USER` | Your Gmail address |
| `EMAIL_PASS` | Google → Manage Account → App Passwords |

### 2. Fill client/.env
| Key | Where to get |
|---|---|
| `VITE_FIREBASE_*` | Firebase Console → Project Settings → Web app |

### 3. Run

```bash
# Terminal 1 - Backend
cd server
npm install
npm run server

# Terminal 2 - Frontend
cd client
npm install
npm run dev
```

Open **http://localhost:5173**

---

## IMPORTANT - Never commit .env files
Both .gitignore files are set up to exclude .env automatically.

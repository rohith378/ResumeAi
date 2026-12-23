import express from "express";
import cors from "cors";
import "dotenv/config";
import connectDB, { databaseReady } from "./configs/db.js";
import userRouter from "./routes/userRoutes.js";
import resumeRouter from "./routes/resumeRoutes.js";
import aiRouter from "./routes/aiRoutes.js";

const app = express();
const PORT = process.env.PORT || 8000;

if (!process.env.MONGODB_URI?.trim()) throw new Error("MONGODB_URI is required");

// CLIENT_URL is also the single destination for password reset links.
const clientOrigins = [
  process.env.CLIENT_URL,
  ...(process.env.ADDITIONAL_CLIENT_URLS || '').split(','),
  'http://localhost:5173',
  'http://localhost:5174',
].map(url => url?.trim().replace(/\/+$/, '')).filter(Boolean);

const corsOptions = {
  origin: clientOrigins,
  credentials: true,
  methods: ['GET', 'POST', 'PUT', 'DELETE', 'OPTIONS'],
  allowedHeaders: ['Content-Type', 'Authorization'],
};

app.use(cors(corsOptions));

app.use(express.json({ limit: '10mb' }));
app.use(express.urlencoded({ limit: '10mb', extended: true }));

app.use((req, res, next) => {
  if (databaseReady()) return next();
  res.set("Retry-After", "15");
  return res.status(503).json({ message: "Database temporarily unavailable. Try again in a moment." });
});
app.get('/', (req, res) => res.send("Server is live"));
app.use('/api/users', userRouter);
app.use('/api/resumes', resumeRouter);
app.use('/api/ai', aiRouter);

app.listen(PORT, '0.0.0.0', () => {
  console.log(`Server is running on port ${PORT}`);
});

await connectDB();

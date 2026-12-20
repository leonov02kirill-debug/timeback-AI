import express from "express";
import helmet from "helmet";
import multer from "multer";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const app = express();
const port = process.env.PORT || 3000;

app.use(helmet({ contentSecurityPolicy: false }));
app.use(express.static(path.join(__dirname, "public")));

const upload = multer({
  storage: multer.memoryStorage(),
  limits: { fileSize: 10 * 1024 * 1024 },
  fileFilter: (_req, file, cb) => {
    const allowed = ["image/jpeg", "image/png", "image/webp"];
    cb(allowed.includes(file.mimetype) ? null : new Error("Use JPG, PNG, or WebP."), allowed.includes(file.mimetype));
  }
});

app.post("/api/process", upload.single("photo"), async (req, res) => {
  if (!req.file) return res.status(400).json({ error: "Please upload an image." });

  // AI provider integration goes here.
  // Keep provider API keys on the server in environment variables,
  // never in public/app.js or other browser code.
  return res.status(501).json({
    error: "The AI engine is not connected yet. The upload is working; connect a colorization and photo-animation provider to enable processing."
  });
});

app.use((err, _req, res, _next) => {
  const message = err instanceof multer.MulterError && err.code === "LIMIT_FILE_SIZE"
    ? "The image must be 10 MB or smaller."
    : (err.message || "Upload failed.");
  res.status(400).json({ error: message });
});

app.listen(port, () => console.log(`TimeBack AI running on http://localhost:${port}`));
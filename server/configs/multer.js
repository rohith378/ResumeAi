import multer from "multer";

const readPhoto = multer({
  storage: multer.memoryStorage(),
  limits: { files: 1, fileSize: 5 * 1024 * 1024, fields: 8, fieldSize: 10 * 1024 * 1024 },
}).single("image");

export default function uploadPhoto(req, res, next) {
  readPhoto(req, res, (error) => {
    if (!error) return next();
    if (error.code === "LIMIT_FILE_SIZE") {
      return res.status(413).json({ message: "Choose a photo smaller than 5 MB." });
    }
    return res.status(400).json({ message: "Could not read the upload. Choose one photo and try again." });
  });
}

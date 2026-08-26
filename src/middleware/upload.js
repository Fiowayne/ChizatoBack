import multer from "multer";
import path from "path";
import fs from "fs";
import { fileURLToPath } from "url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const uploadDir = path.join(__dirname, "../../uploads/products");

if (!fs.existsSync(uploadDir)) {
  fs.mkdirSync(uploadDir, { recursive: true });
}

const storage = multer.diskStorage({
  destination: (_req, _file, cb) => cb(null, uploadDir),
  filename: (_req, file, cb) => {
    const unique = `${Date.now()}-${Math.round(Math.random() * 1e9)}`;
    cb(null, `${unique}${path.extname(file.originalname).toLowerCase()}`);
  },
});

const allowedExtensions = /\.(jpe?g|png|webp|gif)$/i;
const allowedMimeTypes = /^image\/(jpe?g|png|webp|gif)$/;

const fileFilter = (_req, file, cb) => {
  const validExt = allowedExtensions.test(file.originalname);
  const validMime = allowedMimeTypes.test(file.mimetype);
  if (validExt && validMime) {
    cb(null, true);
  } else {
    cb(new Error("Solo se permiten imágenes JPG, PNG, WEBP o GIF."));
  }
};

export const uploadProductImage = multer({
  storage,
  limits: { fileSize: 5 * 1024 * 1024 },
  fileFilter,
});

export const productUploadDir = uploadDir;

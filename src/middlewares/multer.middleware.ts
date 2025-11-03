// node modules
import fs from "fs";
import path from "path";
import multer from "multer";

// Define upload directory
const UPLOAD_DIR = path.join(__dirname, "../../public/upload");

// Ensure the upload directory exists
if (!fs.existsSync(UPLOAD_DIR)) {
  fs.mkdirSync(UPLOAD_DIR, { recursive: true });
}

// Configure multer storage
const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, UPLOAD_DIR);
  },
  filename: (req, file, cb) => {
    // Prepend timestamp to the original file name to avoid collisions
    const uniqueSuffix = `${Date.now()}-${file.originalname}`;
    cb(null, `file-${uniqueSuffix}`);
  },
});

// Multer upload instance
export const upload = multer({
  storage,
  limits: {
    fileSize: 5 * 1024 * 1024, // limit file size to 5MB
  },
  fileFilter: (req, file, cb) => {
    // Accept only images
    if (file.mimetype.startsWith("image/")) {
      cb(null, true); // accept file
    } else {
        
      cb(null, false); // reject file
    }
  },
});

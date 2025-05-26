const multer = require('multer');
const path = require('path');
const fs = require('fs');

// Create uploads directories if not existing
const createDirIfNotExist = (dir) => {
  if (!fs.existsSync(dir)) {
    fs.mkdirSync(dir, { recursive: true });
  }
};

const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    const isImage = file.mimetype.startsWith('image/');
    const dir = isImage ? './uploads/images' : './uploads/files';

    createDirIfNotExist(dir);
    cb(null, dir);
  },
  filename: (req, file, cb) => {
    const ext = path.extname(file.originalname).toLowerCase();
    const uniqueSuffix = `${Date.now()}-${Math.round(Math.random() * 1e9)}`;
    cb(null, uniqueSuffix + ext);
  },
});

// Allowed MIME types for both files and images
const allowedMimeTypes = [
  'application/pdf',
  'application/zip',
  'application/x-msdownload', // exe
  'image/jpeg',
  'image/png',
  'image/webp',
  'image/jpg',
  'image/gif',
];

const fileFilter = (req, file, cb) => {
  if (!allowedMimeTypes.includes(file.mimetype)) {
    // Pass a MulterError with a custom message for invalid file types
    return cb(new multer.MulterError('LIMIT_UNEXPECTED_FILE', 'Invalid file type. Only PDF, ZIP, EXE, JPG, PNG, WEBP, GIF files are allowed.'));
  }
  cb(null, true);
};

// Multer config
const fileUpload = multer({
  storage,
  fileFilter,
  limits: {
    fileSize: 10 * 1024 * 1024,    // 10 MB per file
    fieldSize: 20 * 1024 * 1024,   // 20 MB for non-file fields (text data)
  },
});

module.exports = fileUpload;

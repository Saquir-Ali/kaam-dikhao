// middleware/fileUpload.js
const multer = require('multer');
const path = require('path');
const fs = require('fs');

// Create uploads directory if it doesn't exist
const storage = multer.diskStorage({
  destination: function (req, file, cb) {
    const dir = './uploads/files'; // 👈 Optional: separate folder for files
    if (!fs.existsSync(dir)) {
      fs.mkdirSync(dir, { recursive: true });
    }
    cb(null, dir);
  },
  filename: function (req, file, cb) {
    const ext = path.extname(file.originalname);
    const unique = Date.now() + '-' + Math.round(Math.random() * 1e9);
    cb(null, unique + ext);
  },
});

// File filter to allow only certain types
const fileFilter = (req, file, cb) => {
  const allowedMimeTypes = ['application/pdf', 'application/zip', 'application/x-msdownload'];
  if (!allowedMimeTypes.includes(file.mimetype)) {
    return cb(new Error('Invalid file type. Only PDF, ZIP, EXE files are allowed.'));
  }
  cb(null, true);
};

// Multer upload configuration
const fileUpload = multer({
  storage,
  fileFilter,
  limits: { fileSize: 10 * 1024 * 1024 }, // 10 MB limit
});

module.exports = fileUpload;

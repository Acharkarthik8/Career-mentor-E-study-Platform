// src/utils/multerConfig.js
const multer = require('multer');
const path = require('path');
const fs = require('fs');


// Define storage location and filename
const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    const uploadPath = path.join("uploads", 'temp');
    fs.mkdirSync(uploadPath, { recursive: true });
    cb(null, uploadPath);
  },
  filename: (req, file, cb) => {
    cb(null, Date.now() + "-" + file.originalname);
  }
});

// File type validation (optional)
const fileFilter = (req, file, cb) => {

  const allowedTypes = ['image/jpeg', 'image/png', 'video/mp4', 'application/pdf'];
  if (allowedTypes.includes(file.mimetype)) {
    cb(null, true);
  } else {
    cb(new Error('Invalid file type. Only JPG, PNG, MP4, and PDF are allowed.'), false);
  }
};

// Export the configured multer instance
const upload = multer({ storage, fileFilter });

module.exports = upload;
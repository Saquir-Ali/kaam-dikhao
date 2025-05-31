// routes/uploadRoute.js
const express = require('express');
const router = express.Router();
const upload = require('../middlewares/imageUpload');
const { handleFileUpload, handleImageUpload } = require('../controllers/upload.controllers');

// router.post('/upload-file', upload.array('files', 10), handleFileUpload);
router.post('/upload-image', upload.single('image'), handleImageUpload);
// router.post('/upload-image', upload.single('template-preview'), handleImageUpload);

module.exports = router;

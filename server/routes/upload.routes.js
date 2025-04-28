// routes/uploadRoute.js
const express = require('express');
const router = express.Router();
const upload = require('../middlewares/multer');
const { handleImageUpload } = require('../controllers/upload.controllers');

router.post('/upload', upload.array('images', 10), handleImageUpload);


module.exports = router;

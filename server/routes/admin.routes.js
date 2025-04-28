const express = require('express');
const { createTemplate } = require('../controllers/admin.controllers');
const { isAuthenticated } = require('../middlewares/auth.middleware');
const { isAdmin } = require('../middlewares/admin.middleware');
const upload = require('../middlewares/multer');


const router = express.Router();

// Create a new template 
router.post("/create-template",isAuthenticated,isAdmin,upload.single('previewImage'),createTemplate);

module.exports = router;
  


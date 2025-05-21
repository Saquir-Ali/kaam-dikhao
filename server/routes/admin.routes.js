const express = require('express');
const { createTemplate } = require('../controllers/admin.controllers');
const { isAuthenticated } = require('../middlewares/auth.middleware');
const { isAdmin } = require('../middlewares/admin.middleware');
const imageUpload = require('../middlewares/imageUpload');


const router = express.Router();

// Create a new template 
router.post("/create-template",isAuthenticated,isAdmin,imageUpload.single('previewImage'),createTemplate);

module.exports = router;
  


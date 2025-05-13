const express = require('express');
const {
  getAllTemplates,
  getTemplateById,
  submitTemplate,
  getUserSubmissions,
  getByCustomURI
} = require('../controllers/template.controller');
const { isAuthenticated } = require('../middlewares/auth.middleware');
const fileUpload = require('../middlewares/fileUpload');

const router = express.Router();

// Get all templates
router.get('/', getAllTemplates);

// Get all submissions by a user
router.get('/submited', isAuthenticated ,getUserSubmissions);

// Get a single template
router.get('/:id', getTemplateById);

// Submit a filled template
router.post('/:id/submit',isAuthenticated, fileUpload.any(), submitTemplate);

/// Get portfolio by CustomURI
router.get('/u/:uri', getByCustomURI);

module.exports = router;

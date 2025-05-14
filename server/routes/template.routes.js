const express = require('express');
const {
  getAllTemplates,
  getTemplateById,
  submitTemplate,
  getUserSubmissions,
  getByCustomURI,
  renewSubmission,
  getExpiredSubmissions
} = require('../controllers/template.controller');
const { isAuthenticated } = require('../middlewares/auth.middleware');
const fileUpload = require('../middlewares/fileUpload');

const router = express.Router();

// Get all templates
router.get('/', getAllTemplates);

// Get all submissions by a user
router.get('/submited', isAuthenticated ,getUserSubmissions);

// Get all user Expired Submission
router.get('/expired' ,isAuthenticated , getExpiredSubmissions);

// Get a single template
router.get('/:id', getTemplateById);

// Submit a filled template
router.post('/:id/submit',isAuthenticated, fileUpload.any(), submitTemplate);

// Get portfolio by CustomURI
router.get('/u/:uri', getByCustomURI);

//Renew Submission 
router.patch('/submissions/:id/renew', renewSubmission );

module.exports = router;

const express = require('express');
const { getCurrentUser } = require('../controllers/user.controllers');
const { isAuthenticated } = require('../middlewares/auth.middleware');

const router=express.Router();

router.get('/me',isAuthenticated, getCurrentUser);

module.exports=router;
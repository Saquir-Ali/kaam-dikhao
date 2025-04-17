const express = require("express");
const router = express.Router();
const profileController = require("../controllers/profile.controller");
const { isAuthenticated } = require("../middlewares/auth.middleware");

// Authenticated Routes
router.post("/create", isAuthenticated , profileController.createOrUpdateProfile);
router.get("/me", isAuthenticated, profileController.getMyProfile);

// Public route (optional)
router.get("/user/:userId", profileController.getPublicProfile);

module.exports = router;

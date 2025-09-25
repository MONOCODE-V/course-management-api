import express from "express";
import * as profileController from "../controllers/user.profile.controllers.js";
import { authenticateToken } from "../middleware/auth.js";
import { body } from "express-validator";

const router = express.Router();

// 🔒 ALL PROFILE ROUTES REQUIRE AUTHENTICATION
router.use(authenticateToken);

// 👤 GET MY PROFILE
router.get("/me", profileController.getUserProfile);

// ✏️ UPDATE MY PROFILE
router.patch("/me", [
  body("name")
    .optional()
    .isLength({ min: 2, max: 50 })
    .withMessage("Name must be between 2-50 characters")
    .matches(/^[a-zA-Z\s]+$/)
    .withMessage("Name can only contain letters and spaces"),
  
  body("email")
    .optional()
    .isEmail()
    .withMessage("Please provide a valid email")
    .normalizeEmail()
], profileController.updateUserProfile);

// 🗑️ DELETE MY ACCOUNT
router.delete("/me", [
  body("password")
    .optional()
    .isLength({ min: 6 })
    .withMessage("Password confirmation required")
], profileController.deleteUserAccount);

export default router;

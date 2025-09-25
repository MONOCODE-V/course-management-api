import express from "express";
import * as authController from "../controllers/auth.controllers.js";
import { body } from "express-validator";

const router = express.Router();

// 📝 REGISTER NEW USER (PUBLIC)
router.post("/register", [
  body("name")
    .notEmpty()
    .withMessage("Name is required")
    .isLength({ min: 2, max: 50 })
    .withMessage("Name must be between 2-50 characters")
    .matches(/^[a-zA-Z\s]+$/)
    .withMessage("Name can only contain letters and spaces"),
  
  body("email")
    .isEmail()
    .withMessage("Please provide a valid email")
    .normalizeEmail(),
  
  body("password")
    .isLength({ min: 6 })
    .withMessage("Password must be at least 6 characters")
    .matches(/^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[^A-Za-z\d]).{6,}$/)
    .withMessage("Password must contain at least one uppercase letter, one lowercase letter, one number, and one special character"),
  
  body("age")
    .isInt({ min: 13, max: 120 })
    .withMessage("Age must be between 13 and 120")
], authController.registerUser);

// 🔐 LOGIN USER (PUBLIC)
router.post("/login", [
  body("email")
    .isEmail()
    .withMessage("Please provide a valid email")
    .normalizeEmail(),
  
  body("password")
    .notEmpty()
    .withMessage("Password is required")
], authController.loginUser);

// 🚪 LOGOUT USER (PUBLIC)
router.post("/logout", authController.logoutUser);

export default router;

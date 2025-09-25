import expressAsyncHandler from "express-async-handler";
import { validationResult } from "express-validator";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import { User } from "../data/userSchema.js";

// 📝 REGISTER NEW USER
export const registerUser = expressAsyncHandler(async (req, res) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return res.status(400).json({
      status: "fail",
      data: { validation: errors.array() }
    });
  }

  const { name, email, password, age } = req.body;

  // Check if user already exists
  const existingUser = await User.findOne({ email });
  if (existingUser) {
    return res.status(400).json({
      status: "fail",
      data: { email: "User already exists with this email" }
    });
  }

  // Hash password
  const hashedPassword = await bcrypt.hash(password, 12);

  // Create new user
  const user = await User.create({
    name,
    email,
    password: hashedPassword,
    age,
    role: 'user' // Default role
  });

  // Generate JWT token
  const token = jwt.sign(
    { userId: user._id },
    process.env.JWT_SECRET,
    { expiresIn: process.env.JWT_EXPIRES_IN || '7d' }
  );

  res.status(201).json({
    status: "success",
    data: {
      user: {
        id: user._id,
        name: user.name,
        email: user.email,
        role: user.role
      },
      token
    }
  });
});

// 🔐 LOGIN USER
export const loginUser = expressAsyncHandler(async (req, res) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return res.status(400).json({
      status: "fail",
      data: { validation: errors.array() }
    });
  }

  const { email, password } = req.body;

  // Find user and include password for verification
  const user = await User.findOne({ email }).select('+password');
  if (!user) {
    return res.status(401).json({
      status: "fail",
      data: { auth: "Invalid email or password" }
    });
  }

  // Check password
  const isValidPassword = await bcrypt.compare(password, user.password);
  if (!isValidPassword) {
    return res.status(401).json({
      status: "fail",
      data: { auth: "Invalid email or password" }
    });
  }

  // Generate JWT token
  const token = jwt.sign(
    { userId: user._id },
    process.env.JWT_SECRET,
    { expiresIn: process.env.JWT_EXPIRES_IN || '7d' }
  );

  res.status(200).json({
    status: "success",
    data: {
      user: {
        id: user._id,
        name: user.name,
        email: user.email,
        role: user.role
      },
      token
    }
  });
});

// 🚪 LOGOUT USER
export const logoutUser = expressAsyncHandler(async (req, res) => {
  // For JWT, logout is mainly handled on the client side by removing the token
  // But we can provide a response to confirm logout
  res.status(200).json({
    status: "success",
    data: { message: "Logged out successfully" }
  });
});

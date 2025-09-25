import jwt from "jsonwebtoken";
import { User } from "../data/userSchema.js";
import expressAsyncHandler from "express-async-handler";

// 🔐 VERIFY JWT TOKEN
export const authenticateToken = expressAsyncHandler(async (req, res, next) => {
  let token;

  // Get token from header
  if (req.headers.authorization && req.headers.authorization.startsWith("Bearer")) {
    token = req.headers.authorization.split(" ")[1];
  }

  if (!token) {
    return res.status(401).json({
      status: "fail",
      data: { auth: "Access token required" }
    });
  }

  // Verify token
  const decoded = jwt.verify(token, process.env.JWT_SECRET);

  // Check if user still exists
  const user = await User.findById(decoded.userId);
  if (!user) {
    return res.status(401).json({
      status: "fail",
      data: { auth: "User no longer exists" }
    });
  }

  // Add user to request object
  req.user = {
    userId: user._id,
    email: user.email,
    role: user.role
  };

  next();
});

// 👑 AUTHORIZE ADMIN
export const authorizeAdmin = (req, res, next) => {
  if (req.user.role !== "admin") {
    return res.status(403).json({
      status: "fail",
      data: { auth: "Admin access required" }
    });
  }
  next();
};

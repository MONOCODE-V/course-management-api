import expressAsyncHandler from "express-async-handler";
import { validationResult } from "express-validator";
import bcrypt from "bcryptjs";
import { User } from "../data/userSchema.js";

// 👤 GET USER PROFILE
export const getUserProfile = expressAsyncHandler(async (req, res) => {
  // req.user comes from authentication middleware
  const user = await User.findById(req.user.userId)
    .select("-password"); // Exclude password from response
    // .populate("enrolledCourses", "title price"); // Comment out until we have courses

  if (!user) {
    return res.status(404).json({
      status: "fail",
      data: { user: "User not found" }
    });
  }

  res.status(200).json({
    status: "success",
    data: { user }
  });
});

// ✏️ UPDATE USER PROFILE
export const updateUserProfile = expressAsyncHandler(async (req, res) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return res.status(400).json({
      status: "fail",
      data: { validation: errors.array() }
    });
  }

  const { name, email } = req.body;

  // Check if email is being changed and if it's already taken
  if (email) {
    const existingUser = await User.findOne({ 
      email, 
      _id: { $ne: req.user.userId } // Exclude current user
    });
    
    if (existingUser) {
      return res.status(400).json({
        status: "fail",
        data: { email: "Email already in use" }
      });
    }
  }

  const updatedUser = await User.findByIdAndUpdate(
    req.user.userId,
    { name, email },
    { new: true, runValidators: true }
  ).select("-password");

  res.status(200).json({
    status: "success",
    data: { user: updatedUser }
  });
});

// 🗑️ DELETE USER ACCOUNT
export const deleteUserAccount = expressAsyncHandler(async (req, res) => {
  // Optional: Require password confirmation
  const { password } = req.body;

  const user = await User.findById(req.user.userId);
  if (!user) {
    return res.status(404).json({
      status: "fail",
      data: { user: "User not found" }
    });
  }

  // Verify password before deletion
  if (password) {
    const isValidPassword = await bcrypt.compare(password, user.password);
    if (!isValidPassword) {
      return res.status(401).json({
        status: "fail",
        data: { password: "Password confirmation required" }
      });
    }
  }

  await User.findByIdAndDelete(req.user.userId);

  res.status(200).json({
    status: "success",
    data: { message: "Account deleted successfully" }
  });
});

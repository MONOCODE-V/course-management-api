import express from "express";
import coursesRoute from "./routes/courses.route.js";
import profileRoutes from "./routes/profileRoutes.js";
import authRoutes from "./routes/authRoutes.js";
import mongoose from "mongoose";
import expressAsyncHandler from "express-async-handler";
import dotenv from "dotenv";
import cors from "cors";

// Load environment variables
dotenv.config();

const app = express();

////////////////////////////////////////////////////////////////////////
// Connect to MongoDB
////////////////////////////////////////////////////////////////////////

const connectDB = async () => {
  try {
    await mongoose.connect(process.env.MONGODB_URI);
    console.log("✅ Connected to MongoDB successfully");
  } catch (err) {
    console.error("❌ Error connecting to MongoDB:", err.message);
    process.exit(1); // Exit if database connection fails
  }
};

// Initialize database connection
connectDB();


////////////////////////////////////////////////////////////////////////
// Middlewares
////////////////////////////////////////////////////////////////////////

// Debug middleware (remove in production)
app.use((req, res, next) => {
  console.log(`${req.method} ${req.url}`);
  console.log('Content-Type:', req.get('Content-Type'));
  next();
});

// CORS middleware - allow requests from React app
app.use(cors({
  origin: ['http://localhost:3001', 'http://localhost:3000'],
  credentials: true
}));

// Body parsing middleware
app.use(express.json());

// Health check endpoint for Railway
app.get('/health', (req, res) => {
  res.status(200).json({
    status: 'success',
    message: 'Server is healthy',
    timestamp: new Date().toISOString(),
    environment: process.env.NODE_ENV || 'development'
  });
});

// Root endpoint
app.get('/', (req, res) => {
  res.status(200).json({
    status: 'success',
    message: 'Course Management API is running!',
    version: '1.0.0',
    endpoints: {
      auth: '/api/auth',
      courses: '/api/courses',
      profile: '/api/profile',
      health: '/health'
    }
  });
});

// Routes
app.use("/api/auth", authRoutes);          // PUBLIC: register, login, logout
app.use("/api/courses", coursesRoute);
app.use("/api/profile", profileRoutes);    // PROTECTED: requires authentication

// Global Error Handler (catches errors from express-async-handler)
app.use((error, req, res, next) => {
  console.log("🚨 Express-Async-Handler caught an error:", error.message);
  res.status(500).json({
    status: "error",
    message: error.message,
    stack: process.env.NODE_ENV === 'development' ? error.stack : undefined
  });
});

// 404 handler - must be after all routes // last middleware(handller)
app.use((req, res) => {
  res.status(404).json({
    status: "fail",
    data: {
      message: `Route ${req.originalUrl} not found`,
    },
  });
});

////////////////////////////////////////////////////////////////////////
// Server
////////////////////////////////////////////////////////////////////////

const port = process.env.PORT || 3000;

app.listen(port, '0.0.0.0', () => {
  console.log(`🚀 Server is running on port ${port}`);
  console.log(`🌍 Environment: ${process.env.NODE_ENV || 'development'}`);
  console.log(`🗄️  Database: ${process.env.MONGODB_URI ? 'Connected' : 'Not configured'}`);
});

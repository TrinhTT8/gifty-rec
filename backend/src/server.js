import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import { connectDB } from "./config/db.js";
import { auth } from "express-oauth2-jwt-bearer";

dotenv.config();

const app = express();

// Middleware
app.use(cors());
app.use(express.json());

// Connect DB
connectDB();

// Auth0 JWT middleware (protect API)
const checkJwt = auth({
  audience: process.env.AUTH0_AUDIENCE,
  issuerBaseURL: `https://${process.env.AUTH0_DOMAIN}/`
});

// Public route
app.get("/api/health", (req, res) => {
  res.json({ status: "OK" });
});

// Example protected route
app.get("/api/protected-test", checkJwt, (req, res) => {
  res.json({ message: "You are authenticated!", user: req.auth });
});

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`✅ Server running on port ${PORT}`);
});

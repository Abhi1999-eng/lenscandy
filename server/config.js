const path = require("node:path");
const dotenv = require("dotenv");

dotenv.config({ path: path.join(process.cwd(), ".env.local") });
dotenv.config({ path: path.join(process.cwd(), ".env") });

module.exports = {
  mongoUri:
    process.env.MONGODB_URI || "mongodb://127.0.0.1:27017/lenscandy",
  port: Number(process.env.BACKEND_PORT || 3001),
  frontendUrl: process.env.FRONTEND_URL || "http://localhost:3000",
  jwtSecret: process.env.JWT_SECRET || "lenskandy-local-development-secret",
  adminEmail: process.env.ADMIN_EMAIL || "admin@lenskandy.com",
  adminPassword: process.env.ADMIN_PASSWORD || "Admin@123",
};

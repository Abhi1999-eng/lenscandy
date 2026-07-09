const jwt = require("jsonwebtoken");
const { jwtSecret } = require("./config");

function asyncHandler(handler) {
  return (req, res, next) => Promise.resolve(handler(req, res, next)).catch(next);
}

function requireAdmin(req, res, next) {
  const header = req.headers.authorization || "";
  const token = header.startsWith("Bearer ") ? header.slice(7) : "";

  try {
    req.admin = jwt.verify(token, jwtSecret);
    next();
  } catch {
    res.status(401).json({ message: "Admin authentication required" });
  }
}

function notFound(req, res) {
  res.status(404).json({ message: `Route ${req.method} ${req.path} not found` });
}

function errorHandler(error, req, res, next) {
  if (res.headersSent) return next(error);
  if (error.name === "ValidationError") {
    return res.status(400).json({
      message: Object.values(error.errors).map((item) => item.message).join(", "),
    });
  }
  if (error.code === 11000) {
    return res.status(409).json({
      message: `${Object.keys(error.keyPattern).join(", ")} already exists`,
    });
  }
  console.error(error);
  return res.status(error.status || 500).json({
    message: error.status ? error.message : "Internal server error",
  });
}

module.exports = { asyncHandler, requireAdmin, notFound, errorHandler };


import jwt from "jsonwebtoken";

export function protect(req, res, next) {
  try {
    const JWT_SECRET = process.env.JWT_SECRET;

    if (!JWT_SECRET) {
      console.error("JWT_SECRET is missing from .env");

      return res.status(500).json({
        success: false,
        error: "Server authentication configuration is missing.",
      });
    }

    const token = req.cookies?.interviewmate_token;

    if (!token) {
      return res.status(401).json({
        success: false,
        error: "Please log in to access this resource.",
      });
    }

    const decoded = jwt.verify(token, JWT_SECRET);

    req.userId = decoded.userId;

    next();
  } catch (error) {
    return res.status(401).json({
      success: false,
      error: "Your session is invalid or expired. Please log in again.",
    });
  }
}

import app from "../../server.js";

export default function handler(req, res) {
  const originalUrl = req.url || "/";

  if (!/^\/api\/auth(?:\/|\?|$)/.test(originalUrl)) {
    req.url = `/api/auth${originalUrl.startsWith("/") ? "" : "/"}${originalUrl}`;
  }

  return app(req, res);
}
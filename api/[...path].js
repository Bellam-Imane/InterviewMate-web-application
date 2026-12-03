import app from "../server.js";

export default function handler(req, res) {
  const originalUrl = req.url || "/";

  if (!/^\/api(?:\/|\?|$)/.test(originalUrl)) {
    req.url = `/api${originalUrl.startsWith("/") ? "" : "/"}${originalUrl}`;
  }

  return app(req, res);
}
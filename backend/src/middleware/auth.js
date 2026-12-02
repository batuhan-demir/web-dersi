import jwt from "jsonwebtoken";

export function auth(req, res, next) {
  const header = req.headers.authorization ?? "";

  if (!header.startsWith("Bearer ")) {
    return res.status(401).json({ error: { message: "Missing or invalid Authorization header" } });
  }

  const token = header.slice("Bearer ".length).trim();

  try {
    const payload = jwt.verify(token, process.env.JWT_SECRET);

    req.user = { id: String(payload.sub) };
    next();
  } catch {
    return res.status(401).json({ error: { message: "Invalid or expired token" } });
  }
}

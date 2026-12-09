import "dotenv/config";

import app from "./app.js";

import { connectDatabase } from "./config/database.js";

const PORT = process.env.PORT || 3000;

try {
  if (!process.env.JWT_SECRET) {
    throw new Error("JWT_SECRET is not set");
  }

  if (!process.env.CORS_ORIGIN) {
    throw new Error("CORS_ORIGIN is not set");
  }

  await connectDatabase();
  app.listen(PORT, () => {
    console.log(`API: http://localhost:${PORT}`);
  });
} catch (error) {
  console.error("Sunucu başlatılamadı:", error.message);
  process.exit(1);
}

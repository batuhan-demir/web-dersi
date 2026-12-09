import express from "express";
import cors from "cors";
import eventRoutes from "./routes/event-routes.js";
import authRoutes from "./routes/auth-routes.js";

const app = express();

app.use(cors({ origin: process.env.CORS_ORIGIN }));
app.use(express.json());

app.get("/health", (req, res) => {
  res.json({
    status: "ok",
    time: new Date().toISOString(),
    student: "2311012023",
  });
});

app.use("/auth", authRoutes);
app.use("/events", eventRoutes);

app.use((req, res) => {
  res.status(404).json({ error: { message: "Route not found" } });
});

// eslint-disable-next-line no-unused-vars
app.use((error, req, res, next) => {
  console.error(error);
  res.status(500).json({ error: { message: "Server error" } });
});

export default app;

import express from "express";
import authRoutes from "./routes/authRoutes.js";
import hafalanRoutes from "./routes/hafalanRoutes.js";

const app = express();

app.use(express.json());

app.get("/", (req, res) => {
  res.json({
    success: true,
    message: "Quran Hafiz API — Sistem Manajemen Hafalan Quran & Murajaah",
    endpoints: {
      auth: {
        register: "POST /api/auth/register",
        login: "POST /api/auth/login",
        me: "GET /api/auth/me (protected)",
      },
      hafalan: {
        list: "GET /api/hafalan (protected)",
        detail: "GET /api/hafalan/:id (protected)",
        create: "POST /api/hafalan (protected)",
        update: "PUT /api/hafalan/:id (protected)",
        delete: "DELETE /api/hafalan/:id (protected)",
      },
    },
  });
});

app.use("/api/auth", authRoutes);
app.use("/api/hafalan", hafalanRoutes);

app.use((req, res) => {
  res.status(404).json({
    success: false,
    message: `Route ${req.method} ${req.originalUrl} tidak ditemukan`,
  });
});

app.use((err, req, res, next) => {
  console.error(err);
  res.status(500).json({
    success: false,
    message: "Terjadi kesalahan server",
    error: err.message,
  });
});

export default app;

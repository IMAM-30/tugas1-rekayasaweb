import jwt from "jsonwebtoken";
import { findUserById } from "../models/userModel.js";

export const authenticate = (req, res, next) => {
  const header = req.headers.authorization;

  if (!header || !header.startsWith("Bearer ")) {
    return res.status(401).json({
      success: false,
      message: "Token tidak ditemukan. Sertakan header Authorization: Bearer <token>",
    });
  }

  const token = header.split(" ")[1];

  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    const user = findUserById(decoded.id);

    if (!user) {
      return res.status(401).json({
        success: false,
        message: "User tidak ditemukan",
      });
    }

    req.user = { id: user.id, nama: user.nama, email: user.email };
    next();
  } catch (err) {
    return res.status(401).json({
      success: false,
      message: "Token tidak valid atau kadaluarsa",
    });
  }
};

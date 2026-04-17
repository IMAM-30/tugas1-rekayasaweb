import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import { createUser, findUserByEmail } from "../models/userModel.js";

export const register = async (req, res) => {
  try {
    const { nama, email, password } = req.body;

    if (findUserByEmail(email)) {
      return res.status(400).json({
        success: false,
        message: "Email sudah terdaftar",
      });
    }

    const hashed = await bcrypt.hash(password, 10);
    const user = createUser({ nama, email, password: hashed });

    return res.status(201).json({
      success: true,
      message: "Registrasi berhasil",
      data: { id: user.id, nama: user.nama, email: user.email },
    });
  } catch (err) {
    return res.status(500).json({
      success: false,
      message: "Terjadi kesalahan server",
      error: err.message,
    });
  }
};

export const login = async (req, res) => {
  try {
    const { email, password } = req.body;
    const user = findUserByEmail(email);

    if (!user) {
      return res.status(400).json({
        success: false,
        message: "Email atau password salah",
      });
    }

    const valid = await bcrypt.compare(password, user.password);
    if (!valid) {
      return res.status(400).json({
        success: false,
        message: "Email atau password salah",
      });
    }

    const token = jwt.sign(
      { id: user.id, email: user.email },
      process.env.JWT_SECRET,
      { expiresIn: process.env.JWT_EXPIRES_IN || "1d" }
    );

    return res.status(200).json({
      success: true,
      message: "Login berhasil",
      data: {
        user: { id: user.id, nama: user.nama, email: user.email },
        token,
      },
    });
  } catch (err) {
    return res.status(500).json({
      success: false,
      message: "Terjadi kesalahan server",
      error: err.message,
    });
  }
};

export const me = (req, res) => {
  return res.status(200).json({
    success: true,
    message: "Data user login",
    data: req.user,
  });
};

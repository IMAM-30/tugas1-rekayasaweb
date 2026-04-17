import { body } from "express-validator";

export const registerValidator = [
  body("nama")
    .trim()
    .notEmpty().withMessage("Nama wajib diisi")
    .isLength({ min: 3, max: 50 }).withMessage("Nama harus 3-50 karakter")
    .escape(),
  body("email")
    .trim()
    .notEmpty().withMessage("Email wajib diisi")
    .isEmail().withMessage("Format email tidak valid")
    .normalizeEmail(),
  body("password")
    .notEmpty().withMessage("Password wajib diisi")
    .isLength({ min: 6 }).withMessage("Password minimal 6 karakter"),
];

export const loginValidator = [
  body("email")
    .trim()
    .notEmpty().withMessage("Email wajib diisi")
    .isEmail().withMessage("Format email tidak valid")
    .normalizeEmail(),
  body("password")
    .notEmpty().withMessage("Password wajib diisi"),
];

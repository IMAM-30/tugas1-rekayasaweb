import { body } from "express-validator";
import { getSuratByNomor } from "../data/surat.js";

const STATUS_ALLOWED = ["proses", "lancar", "mutqin"];

export const createHafalanValidator = [
  body("surat")
    .notEmpty().withMessage("Nomor surat wajib diisi")
    .isInt({ min: 1, max: 114 }).withMessage("Nomor surat harus 1-114")
    .toInt(),
  body("ayatMulai")
    .notEmpty().withMessage("Ayat mulai wajib diisi")
    .isInt({ min: 1 }).withMessage("Ayat mulai minimal 1")
    .toInt(),
  body("ayatSelesai")
    .notEmpty().withMessage("Ayat selesai wajib diisi")
    .isInt({ min: 1 }).withMessage("Ayat selesai minimal 1")
    .toInt()
    .custom((value, { req }) => {
      if (value < req.body.ayatMulai) {
        throw new Error("Ayat selesai harus >= ayat mulai");
      }
      const surat = getSuratByNomor(req.body.surat);
      if (surat && value > surat.jumlahAyat) {
        throw new Error(
          `Ayat selesai melebihi jumlah ayat surat ${surat.nama} (${surat.jumlahAyat} ayat)`
        );
      }
      return true;
    }),
  body("status")
    .optional()
    .isIn(STATUS_ALLOWED)
    .withMessage(`Status harus salah satu dari: ${STATUS_ALLOWED.join(", ")}`),
  body("catatan")
    .optional()
    .trim()
    .isLength({ max: 500 }).withMessage("Catatan maksimal 500 karakter")
    .escape(),
];

export const updateHafalanValidator = [
  body("status")
    .optional()
    .isIn(STATUS_ALLOWED)
    .withMessage(`Status harus salah satu dari: ${STATUS_ALLOWED.join(", ")}`),
  body("catatan")
    .optional()
    .trim()
    .isLength({ max: 500 }).withMessage("Catatan maksimal 500 karakter")
    .escape(),
  body("terakhirMurajaah")
    .optional()
    .isISO8601().withMessage("Format tanggal harus ISO8601 (YYYY-MM-DD)"),
];

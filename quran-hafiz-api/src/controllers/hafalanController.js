import {
  findAllByUser,
  findByIdAndUser,
  createHafalan,
  updateHafalan,
  deleteHafalan,
} from "../models/hafalanModel.js";
import { getSuratByNomor } from "../data/surat.js";

export const getAll = (req, res) => {
  const data = findAllByUser(req.user.id);
  return res.status(200).json({
    success: true,
    message: "Daftar hafalan berhasil diambil",
    total: data.length,
    data,
  });
};

export const getById = (req, res) => {
  const item = findByIdAndUser(req.params.id, req.user.id);
  if (!item) {
    return res.status(404).json({
      success: false,
      message: "Hafalan tidak ditemukan",
    });
  }
  return res.status(200).json({
    success: true,
    message: "Detail hafalan",
    data: item,
  });
};

export const create = (req, res) => {
  try {
    const { surat, ayatMulai, ayatSelesai, status, catatan } = req.body;
    const suratInfo = getSuratByNomor(surat);

    const newItem = createHafalan(req.user.id, {
      surat,
      namaSurat: suratInfo.nama,
      ayatMulai,
      ayatSelesai,
      status: status || "proses",
      catatan: catatan || "",
      terakhirMurajaah: null,
    });

    return res.status(201).json({
      success: true,
      message: "Hafalan berhasil ditambahkan",
      data: newItem,
    });
  } catch (err) {
    return res.status(500).json({
      success: false,
      message: "Gagal menambahkan hafalan",
      error: err.message,
    });
  }
};

export const update = (req, res) => {
  const updated = updateHafalan(req.params.id, req.user.id, req.body);
  if (!updated) {
    return res.status(404).json({
      success: false,
      message: "Hafalan tidak ditemukan",
    });
  }
  return res.status(200).json({
    success: true,
    message: "Hafalan berhasil diupdate",
    data: updated,
  });
};

export const remove = (req, res) => {
  const ok = deleteHafalan(req.params.id, req.user.id);
  if (!ok) {
    return res.status(404).json({
      success: false,
      message: "Hafalan tidak ditemukan",
    });
  }
  return res.status(200).json({
    success: true,
    message: "Hafalan berhasil dihapus",
  });
};

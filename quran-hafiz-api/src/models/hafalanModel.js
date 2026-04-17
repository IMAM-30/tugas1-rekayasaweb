import { v4 as uuidv4 } from "uuid";
import { readDB, writeDB } from "./db.js";

export const findAllByUser = (userId) => {
  const db = readDB();
  return db.hafalan.filter((h) => h.userId === userId);
};

export const findByIdAndUser = (id, userId) => {
  const db = readDB();
  return db.hafalan.find((h) => h.id === id && h.userId === userId);
};

export const createHafalan = (userId, data) => {
  const db = readDB();
  const newItem = {
    id: uuidv4(),
    userId,
    ...data,
    createdAt: new Date().toISOString(),
  };
  db.hafalan.push(newItem);
  writeDB(db);
  return newItem;
};

export const updateHafalan = (id, userId, data) => {
  const db = readDB();
  const idx = db.hafalan.findIndex((h) => h.id === id && h.userId === userId);
  if (idx === -1) return null;
  db.hafalan[idx] = { ...db.hafalan[idx], ...data };
  writeDB(db);
  return db.hafalan[idx];
};

export const deleteHafalan = (id, userId) => {
  const db = readDB();
  const idx = db.hafalan.findIndex((h) => h.id === id && h.userId === userId);
  if (idx === -1) return false;
  db.hafalan.splice(idx, 1);
  writeDB(db);
  return true;
};

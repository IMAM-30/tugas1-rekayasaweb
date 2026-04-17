import { v4 as uuidv4 } from "uuid";
import { readDB, writeDB } from "./db.js";

export const findUserByEmail = (email) => {
  const db = readDB();
  return db.users.find((u) => u.email === email);
};

export const findUserById = (id) => {
  const db = readDB();
  return db.users.find((u) => u.id === id);
};

export const createUser = ({ nama, email, password }) => {
  const db = readDB();
  const newUser = {
    id: uuidv4(),
    nama,
    email,
    password,
    createdAt: new Date().toISOString(),
  };
  db.users.push(newUser);
  writeDB(db);
  return newUser;
};

import fs from "fs";
import path from "path";
import crypto from "crypto";
import { fileURLToPath } from "url";
import { portfolioSeed } from "../data/portfolioSeed.js";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const STORE_PATH = path.resolve(__dirname, "../data/local-store.json");

const createId = () => crypto.randomBytes(12).toString("hex");

const buildInitialStore = () => ({
  profile: { _id: createId(), ...portfolioSeed.profile },
  skills: portfolioSeed.skills.map((item) => ({ _id: createId(), ...item })),
  projects: portfolioSeed.projects.map((item) => ({ _id: createId(), ...item })),
  education: portfolioSeed.education.map((item) => ({ _id: createId(), ...item })),
  certifications: portfolioSeed.certifications.map((item) => ({
    _id: createId(),
    ...item,
  })),
  experiences: [],
  messages: [],
});

const ensureStore = () => {
  if (!fs.existsSync(STORE_PATH)) {
    fs.mkdirSync(path.dirname(STORE_PATH), { recursive: true });
    fs.writeFileSync(
      STORE_PATH,
      JSON.stringify(buildInitialStore(), null, 2),
      "utf-8"
    );
  }
};

export const readStore = () => {
  ensureStore();
  try {
    const raw = fs.readFileSync(STORE_PATH, "utf-8");
    return JSON.parse(raw);
  } catch (err) {
    const fallback = buildInitialStore();
    writeStore(fallback);
    return fallback;
  }
};

export const writeStore = (data) => {
  fs.mkdirSync(path.dirname(STORE_PATH), { recursive: true });
  fs.writeFileSync(STORE_PATH, JSON.stringify(data, null, 2), "utf-8");
};

export const createRecord = (collection, payload) => {
  const store = readStore();
  const record = {
    _id: createId(),
    ...payload,
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  };

  if (collection === "profile") {
    store.profile = record;
  } else {
    store[collection] = [...(store[collection] || []), record];
  }

  writeStore(store);
  return record;
};

export const updateRecordById = (collection, id, payload) => {
  const store = readStore();
  if (collection === "profile") {
    if (!store.profile) return null;
    store.profile = {
      ...store.profile,
      ...payload,
      updatedAt: new Date().toISOString(),
    };
    writeStore(store);
    return store.profile;
  }

  const list = store[collection] || [];
  const index = list.findIndex((item) => item._id === id);
  if (index === -1) return null;

  list[index] = {
    ...list[index],
    ...payload,
    updatedAt: new Date().toISOString(),
  };
  store[collection] = list;
  writeStore(store);
  return list[index];
};

export const deleteRecordById = (collection, id) => {
  const store = readStore();
  if (collection === "profile") {
    if (!store.profile) return null;
    const deleted = store.profile;
    store.profile = null;
    writeStore(store);
    return deleted;
  }

  const list = store[collection] || [];
  const index = list.findIndex((item) => item._id === id);
  if (index === -1) return null;

  const [deleted] = list.splice(index, 1);
  store[collection] = list;
  writeStore(store);
  return deleted;
};

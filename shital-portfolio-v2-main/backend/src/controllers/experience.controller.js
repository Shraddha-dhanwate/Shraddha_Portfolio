import Experience from "../models/Experience.js";
import { createCrudHandlers } from "../utils/crudHandlers.js";

const handlers = createCrudHandlers({
  Model: Experience,
  collection: "experiences",
  label: "Experience",
  pluralLabel: "Experiences",
});

export const createExperience = handlers.create;
export const getExperiences = handlers.getAll;
export const getExperienceById = handlers.getById;
export const updateExperience = handlers.update;
export const deleteExperience = handlers.remove;

import Education from "../models/Education.js";
import { createCrudHandlers } from "../utils/crudHandlers.js";

const handlers = createCrudHandlers({
  Model: Education,
  collection: "education",
  label: "Education",
  pluralLabel: "Education",
});

export const createEducation = handlers.create;
export const getEducations = handlers.getAll;
export const getEducationById = handlers.getById;
export const updateEducation = handlers.update;
export const deleteEducation = handlers.remove;

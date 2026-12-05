import Project from "../models/Project.js";
import { createCrudHandlers } from "../utils/crudHandlers.js";

const handlers = createCrudHandlers({
  Model: Project,
  collection: "projects",
  label: "Project",
  pluralLabel: "Projects",
});

export const createProject = handlers.create;
export const getProjects = handlers.getAll;
export const getProjectById = handlers.getById;
export const updateProject = handlers.update;
export const deleteProject = handlers.remove;

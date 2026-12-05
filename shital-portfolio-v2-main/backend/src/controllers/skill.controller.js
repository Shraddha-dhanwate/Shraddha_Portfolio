import Skill from "../models/Skill.js";
import { createCrudHandlers } from "../utils/crudHandlers.js";

const handlers = createCrudHandlers({
  Model: Skill,
  collection: "skills",
  label: "Skill",
  pluralLabel: "Skills",
});

export const createSkill = handlers.create;
export const getSkills = handlers.getAll;
export const getSkillById = handlers.getById;
export const updateSkill = handlers.update;
export const deleteSkill = handlers.remove;

import Certification from "../models/Certification.js";
import { createCrudHandlers } from "../utils/crudHandlers.js";

const handlers = createCrudHandlers({
  Model: Certification,
  collection: "certifications",
  label: "Certification",
  pluralLabel: "Certifications",
});

export const createCertification = handlers.create;
export const getCertifications = handlers.getAll;
export const getCertificationById = handlers.getById;
export const updateCertification = handlers.update;
export const deleteCertification = handlers.remove;

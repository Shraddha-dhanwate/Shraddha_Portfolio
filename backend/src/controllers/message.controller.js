import Message from "../models/Message.js";
import { createCrudHandlers } from "../utils/crudHandlers.js";

const handlers = createCrudHandlers({
  Model: Message,
  collection: "messages",
  label: "Message",
  pluralLabel: "Messages",
  sort: { createdAt: -1 },
  sortLocal: (a, b) =>
    new Date(b.createdAt || 0).getTime() - new Date(a.createdAt || 0).getTime(),
});

export const createMessage = handlers.create;
export const getMessages = handlers.getAll;
export const getMessageById = handlers.getById;
export const updateMessage = handlers.update;
export const deleteMessage = handlers.remove;

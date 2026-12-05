import { isDBConnected } from "../db/database.js";
import {
  readStore,
  createRecord,
  updateRecordById,
  deleteRecordById,
} from "../db/localStore.js";

/**
 * Creates standard CRUD Express handlers that use Mongoose when MongoDB is connected
 * and seamlessly fall back to the local JSON store otherwise.
 */
export const createCrudHandlers = ({
  Model,
  collection,
  label,
  pluralLabel,
  sort = { order: 1 },
  sortLocal,
}) => {
  const sortItems = (items) => {
    if (sortLocal) return [...items].sort(sortLocal);
    return [...items].sort((a, b) => (a.order ?? 0) - (b.order ?? 0));
  };

  return {
    create: async (req, res) => {
      try {
        const record = isDBConnected()
          ? await Model.create(req.body)
          : createRecord(collection, req.body);

        res.status(201).json({
          success: true,
          message: `${label} created successfully`,
          data: record,
        });
      } catch (error) {
        console.error(`Create ${label.toLowerCase()} error:`, error);
        res.status(500).json({
          success: false,
          message: `Failed to create ${label.toLowerCase()}`,
        });
      }
    },

    getAll: async (req, res) => {
      try {
        const items = isDBConnected()
          ? await Model.find().sort(sort)
          : sortItems(readStore()[collection] || []);

        res.status(200).json({
          success: true,
          count: items.length,
          data: items,
        });
      } catch (error) {
        console.error(`Get ${pluralLabel.toLowerCase()} error:`, error);
        res.status(500).json({
          success: false,
          message: `Failed to fetch ${pluralLabel.toLowerCase()}`,
        });
      }
    },

    getById: async (req, res) => {
      try {
        const { id } = req.params;
        const item = isDBConnected()
          ? await Model.findById(id)
          : (readStore()[collection] || []).find((entry) => entry._id === id);

        if (!item) {
          return res.status(404).json({
            success: false,
            message: `${label} not found`,
          });
        }

        res.status(200).json({
          success: true,
          data: item,
        });
      } catch (error) {
        console.error(`Get ${label.toLowerCase()} by ID error:`, error);
        res.status(500).json({
          success: false,
          message: `Failed to fetch ${label.toLowerCase()}`,
        });
      }
    },

    update: async (req, res) => {
      try {
        const { id } = req.params;
        const updated = isDBConnected()
          ? await Model.findByIdAndUpdate(id, req.body, {
              returnDocument: "after",
              runValidators: true,
            })
          : updateRecordById(collection, id, req.body);

        if (!updated) {
          return res.status(404).json({
            success: false,
            message: `${label} not found`,
          });
        }

        res.status(200).json({
          success: true,
          message: `${label} updated successfully`,
          data: updated,
        });
      } catch (error) {
        console.error(`Update ${label.toLowerCase()} error:`, error);
        res.status(500).json({
          success: false,
          message: `Failed to update ${label.toLowerCase()}`,
        });
      }
    },

    remove: async (req, res) => {
      try {
        const { id } = req.params;
        const deleted = isDBConnected()
          ? await Model.findByIdAndDelete(id)
          : deleteRecordById(collection, id);

        if (!deleted) {
          return res.status(404).json({
            success: false,
            message: `${label} not found`,
          });
        }

        res.status(200).json({
          success: true,
          message: `${label} deleted successfully`,
        });
      } catch (error) {
        console.error(`Delete ${label.toLowerCase()} error:`, error);
        res.status(500).json({
          success: false,
          message: `Failed to delete ${label.toLowerCase()}`,
        });
      }
    },
  };
};

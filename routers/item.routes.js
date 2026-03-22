import express from "express";
import { CreateItem, deleteItem, getAllItems, getItemsByType, updateItem } from "../controllers/item.controller.js";

const router = express.Router();
router.post("/items", CreateItem);
router.get("/items", getAllItems);
router.get("/items/:type", getItemsByType);
router.delete("/items/:id", deleteItem);
router.put("/items/:id", updateItem);
export default router;
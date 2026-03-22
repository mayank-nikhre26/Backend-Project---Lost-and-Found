import express from "express";
import { createReport } from "../controllers/report.controller.js";

const router = express.Router();

router.post("/reports", createReport);

export default router;
import express from "express";
import { createClaim } from "../controllers/claim.controller.js";
import { verifyToken } from "../middleware/auth.middleware.js";

const router = express.Router();

router.post("/claims", verifyToken, createClaim);

export default router;
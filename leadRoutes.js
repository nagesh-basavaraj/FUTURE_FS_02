import express from "express";
import {
  createLead,
  getLeads,
  updateStatus,
  deleteLead
} from "../controllers/leadControllers.js";

import { protect } from "../middleware/authMiddleware.js";
const router = express.Router();

router.post("/",protect, createLead);
router.get("/",protect, getLeads);
router.put("/:id/status",protect, updateStatus);
router.delete("/:id",protect, deleteLead);

export default router;

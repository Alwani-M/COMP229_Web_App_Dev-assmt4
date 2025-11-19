import express from "express";
import {
  getQualifications,
  addQualification,
  updateQualification,
  deleteQualification
} from "../controllers/qualificationController.js";

const router = express.Router();

router.get("/", getQualifications);
router.post("/", addQualification);
router.put("/:id", updateQualification);
router.delete("/:id", deleteQualification);

export default router;

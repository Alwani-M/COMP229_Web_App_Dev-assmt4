import express from "express";
import {
  createContact,
  getContacts,
  getOneContact,
  updateContact,
  deleteContact
} from "../controllers/contactController.js";

import authMiddleware from "../middleware/authMiddleware.js";

const router = express.Router();

router.post("/", createContact);
router.get("/", authMiddleware, getContacts);
router.get("/:id", authMiddleware, getOneContact);
router.put("/:id", authMiddleware, updateContact);  
router.delete("/:id", authMiddleware, deleteContact);


export default router;

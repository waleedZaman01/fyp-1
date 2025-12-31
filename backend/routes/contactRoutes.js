// routes/contactRoutes.js
import express from "express";
import { createContact, getContacts } from "../controllers/contactController.js";

const router = express.Router();

// POST - Save message
router.post("/", createContact);

// GET - Fetch all messages (optional, for admin)
router.get("/", getContacts);

export default router;

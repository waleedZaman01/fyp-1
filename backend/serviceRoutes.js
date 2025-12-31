// routes/serviceRoutes.js
import express from "express";
import { addService, getServices } from "../controllers/serviceController.js";

const router = express.Router();

// POST → Add new service
router.post("/", addService);

// GET → Get all services
router.get("/", getServices);

export default router;

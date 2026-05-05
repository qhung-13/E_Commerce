import express from "express";
const router = express.Router();
import { createCategory } from "../controllers/categoryController";

import { authenticate, authorizeAdmin } from "../middlewares/authMiddleware";

router.route("/").post(authenticate, authorizeAdmin, createCategory);
router.route("/:categoryId").put(authenticate, authorizeAdmin, updateCategory)

export default router;

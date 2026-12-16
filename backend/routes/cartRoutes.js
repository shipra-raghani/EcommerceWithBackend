import express from "express";
import { addToCart } from "../controller/cartController.js";
import authMiddleware from "../middlewares/authMiddleware.js";
const router = express.Router();
router.post("/add", authMiddleware, addToCart);
export default router;

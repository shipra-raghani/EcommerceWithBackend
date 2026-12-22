import express from "express";
import {
  addToCart,
  getCart,
  removeFromCart,
  updateCartQuantity,
  clearCart,
} from "../controller/cartController.js";
import authMiddleware from "../middlewares/authMiddleware.js";
const router = express.Router();
router.post("/add", authMiddleware, addToCart);
router.get("/", authMiddleware, getCart);
router.delete("/clear", authMiddleware, clearCart);
router.delete("/:id", authMiddleware, removeFromCart);
router.patch("/:id", authMiddleware, updateCartQuantity);
export default router;

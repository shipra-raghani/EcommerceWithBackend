import express from "express";
import {
  getMe,
  loginUser,
  createUser,
  logoutUser,
  getUser,
  updateUserProfile,
} from "../controller/authController.js";
import authMiddleware from "../middlewares/authMiddleware.js";
import upload from "../middlewares/uploadMiddleware.js";

const router = express.Router();
router.post("/register", createUser);
router.post("/login", loginUser);
router.post("/logout", logoutUser);
router.get("/me", authMiddleware, getMe);
router.get("/getUser", authMiddleware, getUser);
router
  .route("/updateUser")
  .put(authMiddleware, upload.single("profilePicture"), updateUserProfile);
export default router;

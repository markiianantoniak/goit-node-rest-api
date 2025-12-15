import express from "express";
import {
  register,
  login,
  logout,
  current,
  updateAvatar,
} from "../controllers/authControllers.js";
import { auth } from "../middlewares/auth.js";
import { upload } from "../middlewares/upload.js";
export const authRouter = express.Router();

authRouter.post("/register", register);
authRouter.post("/login", login);
authRouter.post("/logout", auth, logout);
authRouter.get("/current", auth, current);
authRouter.patch("/avatars", auth, upload.single("avatar"), updateAvatar);

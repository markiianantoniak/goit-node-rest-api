import express from "express";
import {
  register,
  login,
  logout,
  current,
} from "../controllers/authControllers.js";
import { auth } from "../middlewares/auth.js";

export const authRouter = express.Router();

authRouter.post("/register", register);
authRouter.post("/login", login);
authRouter.post("/logout", auth, logout);
authRouter.get("/current", auth, current);

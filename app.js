import express from "express";
import morgan from "morgan";
import cors from "cors";
import path from "path";
import { authRouter } from "./routes/authRouter.js";
import { fileURLToPath } from "url";
import contactsRouter from "./routes/contactsRouter.js";

const app = express();
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

app.use(morgan("tiny"));
app.use(cors());
app.use(express.json());
const publicDir = path.join(__dirname, "public");
app.use(express.static(publicDir));
app.use("/api/auth", authRouter);
app.use("/api/contacts", contactsRouter);

app.use((_, res) => {
  res.status(404).json({ message: "Route not found" });
});

app.use((err, req, res, next) => {
  const { status = 500, message = "Server error" } = err;
  res.status(status).json({ message });
});

export default app;

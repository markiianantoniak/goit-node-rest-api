import "dotenv/config";
import app from "./app.js";
import { initDB } from "./db/connection.js";

const PORT = process.env.PORT || 3000;

const start = async () => {
  await initDB();
  app.listen(PORT, () => {
    console.log(`Server is running. Use our API on port: ${PORT}`);
  });
};

start();

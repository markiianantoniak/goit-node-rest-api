import express from "express";
import {
  getAllContacts,
  getOneContact,
  deleteContact,
  createContact,
  updateContactController,
} from "../controllers/contactsControllers.js";

const router = express.Router();

router.get("/", getAllContacts);
router.get("/:id", getOneContact);
router.post("/", createContact);
router.delete("/:id", deleteContact);
router.put("/:id", updateContactController);

export default router;

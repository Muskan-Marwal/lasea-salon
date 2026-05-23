import { Router } from "express";
import validator from "validator";
import { ContactMessage } from "../models/ContactMessage.js";

const router = Router();

router.post("/", async (req, res) => {
  try {
    const { name, email, message } = req.body ?? {};
    if (!name || typeof name !== "string" || name.trim().length < 2) {
      return res.status(400).json({ message: "Name required" });
    }
    if (!email || typeof email !== "string" || !validator.isEmail(email)) {
      return res.status(400).json({ message: "Valid email required" });
    }
    if (!message || typeof message !== "string" || message.trim().length < 4) {
      return res.status(400).json({ message: "Message required" });
    }
    await ContactMessage.create({
      name: name.trim(),
      email: email.trim(),
      message: message.trim(),
    });
    return res.status(201).json({ message: "Received" });
  } catch (e) {
    console.error(e);
    return res.status(500).json({ message: "Could not save message" });
  }
});

export default router;

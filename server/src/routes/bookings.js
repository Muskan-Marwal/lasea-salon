import { Router } from "express";
import validator from "validator";
import { Booking } from "../models/Booking.js";
import { SERVICE_IDS, STYLIST_IDS, generateTimeSlots } from "../constants.js";
import { sendBookingEmails } from "../services/email.js";

const router = Router();

router.get("/availability", async (req, res) => {
  try {
    const { date, stylistId } = req.query;
    if (!date || typeof date !== "string" || !/^\d{4}-\d{2}-\d{2}$/.test(date)) {
      return res.status(400).json({ message: "Invalid or missing date (YYYY-MM-DD)" });
    }
    if (!stylistId || typeof stylistId !== "string" || !STYLIST_IDS.includes(stylistId)) {
      return res.status(400).json({ message: "Invalid stylist" });
    }
    const all = generateTimeSlots();
    const booked = await Booking.find({ date, stylistId, status: "confirmed" }).select(
      "timeSlot -_id"
    );
    const taken = new Set(booked.map((b) => b.timeSlot));
    const available = all.filter((s) => !taken.has(s));
    return res.json({ available });
  } catch (e) {
    console.error(e);
    return res.status(500).json({ message: "Server error" });
  }
});

router.post("/", async (req, res) => {
  try {
    const { fullName, email, phone, serviceId, stylistId, date, timeSlot, notes } = req.body ?? {};

    if (!fullName || typeof fullName !== "string" || fullName.trim().length < 2) {
      return res.status(400).json({ message: "Please enter your full name" });
    }
    if (!email || typeof email !== "string" || !validator.isEmail(email)) {
      return res.status(400).json({ message: "Valid email required" });
    }
    if (!phone || typeof phone !== "string" || phone.replace(/\D/g, "").length < 8) {
      return res.status(400).json({ message: "Valid phone required" });
    }
    if (!serviceId || !SERVICE_IDS.includes(serviceId)) {
      return res.status(400).json({ message: "Invalid service" });
    }
    if (!stylistId || !STYLIST_IDS.includes(stylistId)) {
      return res.status(400).json({ message: "Invalid stylist" });
    }
    if (!date || typeof date !== "string" || !/^\d{4}-\d{2}-\d{2}$/.test(date)) {
      return res.status(400).json({ message: "Invalid date" });
    }
    const slots = new Set(generateTimeSlots());
    if (!timeSlot || typeof timeSlot !== "string" || !slots.has(timeSlot)) {
      return res.status(400).json({ message: "Invalid time slot" });
    }

    const booking = await Booking.create({
      fullName: fullName.trim(),
      email: email.trim(),
      phone: phone.trim(),
      serviceId,
      stylistId,
      date,
      timeSlot,
      notes: typeof notes === "string" ? notes.trim() : undefined,
    });

    void sendBookingEmails(booking);

    return res.status(201).json({
      message: "Booking confirmed",
      booking: {
        id: booking.id,
        date: booking.date,
        timeSlot: booking.timeSlot,
        stylistId: booking.stylistId,
        serviceId: booking.serviceId,
      },
    });
  } catch (e) {
    if (e && typeof e === "object" && "code" in e && e.code === 11000) {
      return res.status(409).json({
        message: "This time is no longer available for the selected stylist.",
      });
    }
    console.error(e);
    return res.status(500).json({ message: "Could not complete booking" });
  }
});

export default router;

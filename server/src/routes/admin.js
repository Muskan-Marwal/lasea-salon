import { Router } from "express";
import jwt from "jsonwebtoken";
import { Booking } from "../models/Booking.js";
import { requireAdmin } from "../middleware/authAdmin.js";
import { labelFor, SERVICE_LABELS, STYLIST_LABELS } from "../constants.js";

const router = Router();

function adminConfigured() {
  return Boolean(process.env.ADMIN_PASSWORD && process.env.ADMIN_JWT_SECRET);
}

router.post("/login", (req, res) => {
  if (!adminConfigured()) {
    return res.status(503).json({ message: "Admin login is not configured on the server" });
  }

  const { password } = req.body ?? {};
  if (!password || typeof password !== "string") {
    return res.status(400).json({ message: "Password required" });
  }

  if (password !== process.env.ADMIN_PASSWORD) {
    return res.status(401).json({ message: "Invalid password" });
  }

  const token = jwt.sign({ role: "admin" }, process.env.ADMIN_JWT_SECRET, {
    expiresIn: "7d",
  });

  return res.json({ token, expiresIn: "7d" });
});

router.get("/bookings", requireAdmin, async (req, res) => {
  try {
    const { date, status } = req.query;
    const filter = {};

    if (date && typeof date === "string") {
      if (!/^\d{4}-\d{2}-\d{2}$/.test(date)) {
        return res.status(400).json({ message: "Invalid date (YYYY-MM-DD)" });
      }
      filter.date = date;
    }

    if (status && typeof status === "string" && status !== "all") {
      if (!["confirmed", "cancelled"].includes(status)) {
        return res.status(400).json({ message: "Invalid status" });
      }
      filter.status = status;
    }

    const bookings = await Booking.find(filter)
      .sort({ date: 1, timeSlot: 1, createdAt: -1 })
      .lean();

    const enriched = bookings.map((b) => ({
      id: b._id.toString(),
      fullName: b.fullName,
      email: b.email,
      phone: b.phone,
      serviceId: b.serviceId,
      serviceLabel: labelFor(SERVICE_LABELS, b.serviceId),
      stylistId: b.stylistId,
      stylistLabel: labelFor(STYLIST_LABELS, b.stylistId),
      date: b.date,
      timeSlot: b.timeSlot,
      notes: b.notes,
      status: b.status,
      createdAt: b.createdAt,
    }));

    return res.json({ bookings: enriched, count: enriched.length });
  } catch (e) {
    console.error(e);
    return res.status(500).json({ message: "Could not load bookings" });
  }
});

router.patch("/bookings/:id", requireAdmin, async (req, res) => {
  try {
    const { id } = req.params;
    const { status } = req.body ?? {};

    if (status !== "cancelled" && status !== "confirmed") {
      return res.status(400).json({ message: "Status must be confirmed or cancelled" });
    }

    const booking = await Booking.findByIdAndUpdate(
      id,
      { status },
      { new: true, runValidators: true }
    );

    if (!booking) {
      return res.status(404).json({ message: "Booking not found" });
    }

    return res.json({
      message: status === "cancelled" ? "Booking cancelled" : "Booking restored",
      booking: {
        id: booking.id,
        status: booking.status,
      },
    });
  } catch (e) {
    console.error(e);
    return res.status(500).json({ message: "Could not update booking" });
  }
});

export default router;

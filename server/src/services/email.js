import nodemailer from "nodemailer";
import { labelFor, SERVICE_LABELS, STYLIST_LABELS } from "../constants.js";

function isEmailConfigured() {
  return Boolean(
    process.env.SMTP_HOST &&
      process.env.SMTP_USER &&
      process.env.SMTP_PASS &&
      process.env.SALON_NOTIFY_EMAIL
  );
}

function createTransport() {
  const port = Number(process.env.SMTP_PORT) || 587;
  return nodemailer.createTransport({
    host: process.env.SMTP_HOST,
    port,
    secure: port === 465,
    auth: {
      user: process.env.SMTP_USER,
      pass: process.env.SMTP_PASS,
    },
  });
}

function formatBookingHtml(booking) {
  const service = labelFor(SERVICE_LABELS, booking.serviceId);
  const stylist = labelFor(STYLIST_LABELS, booking.stylistId);
  return `
    <div style="font-family: Georgia, serif; color: #0F0F0F; max-width: 520px;">
      <p style="letter-spacing: 0.2em; text-transform: uppercase; font-size: 11px; color: #C8A96B;">Lasea · New booking</p>
      <h2 style="font-weight: 500; margin: 16px 0 8px;">${booking.fullName}</h2>
      <table style="width: 100%; border-collapse: collapse; font-size: 14px;">
        <tr><td style="padding: 8px 0; color: #666;">Date</td><td><strong>${booking.date}</strong> at ${booking.timeSlot}</td></tr>
        <tr><td style="padding: 8px 0; color: #666;">Service</td><td>${service}</td></tr>
        <tr><td style="padding: 8px 0; color: #666;">Stylist</td><td>${stylist}</td></tr>
        <tr><td style="padding: 8px 0; color: #666;">Phone</td><td>${booking.phone}</td></tr>
        <tr><td style="padding: 8px 0; color: #666;">Email</td><td>${booking.email}</td></tr>
        ${booking.notes ? `<tr><td style="padding: 8px 0; color: #666;">Notes</td><td>${booking.notes}</td></tr>` : ""}
      </table>
    </div>
  `;
}

/**
 * Sends salon alert + guest confirmation. Never throws — logs on failure.
 * @param {import("../models/Booking.js").Booking} booking
 */
export async function sendBookingEmails(booking) {
  if (!isEmailConfigured()) {
    console.warn("[email] SMTP or SALON_NOTIFY_EMAIL not set — skipping notifications");
    return;
  }

  const salonName = process.env.SALON_NAME || "Lasea";
  const from = process.env.SMTP_FROM || process.env.SMTP_USER;
  const notifyTo = process.env.SALON_NOTIFY_EMAIL;
  const transporter = createTransport();
  const html = formatBookingHtml(booking);
  const service = labelFor(SERVICE_LABELS, booking.serviceId);
  const stylist = labelFor(STYLIST_LABELS, booking.stylistId);

  try {
    await transporter.sendMail({
      from: `"${salonName}" <${from}>`,
      to: notifyTo,
      subject: `New booking · ${booking.fullName} · ${booking.date} ${booking.timeSlot}`,
      html,
      text: `New booking\n${booking.fullName}\n${booking.date} ${booking.timeSlot}\n${service} with ${stylist}\n${booking.phone}\n${booking.email}`,
    });
  } catch (e) {
    console.error("[email] Salon notification failed:", e.message);
  }

  try {
    await transporter.sendMail({
      from: `"${salonName}" <${from}>`,
      to: booking.email,
      subject: `Your ${salonName} appointment is confirmed`,
      html: `
        <div style="font-family: Georgia, serif; color: #0F0F0F; max-width: 520px;">
          <p style="letter-spacing: 0.2em; text-transform: uppercase; font-size: 11px; color: #C8A96B;">${salonName}</p>
          <h2 style="font-weight: 500;">Thank you, ${booking.fullName}</h2>
          <p style="line-height: 1.6;">Your appointment is confirmed for <strong>${booking.date}</strong> at <strong>${booking.timeSlot}</strong>.</p>
          <p style="line-height: 1.6;"><strong>${service}</strong> · ${stylist}</p>
          <p style="font-size: 13px; color: #666;">Need to reschedule? Please contact us at least 12 hours in advance.</p>
        </div>
      `,
      text: `Your ${salonName} appointment is confirmed for ${booking.date} at ${booking.timeSlot}. ${service} with ${stylist}.`,
    });
  } catch (e) {
    console.error("[email] Guest confirmation failed:", e.message);
  }
}

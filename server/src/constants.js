export const SERVICE_IDS = [
  "hair-styling",
  "hair-spa",
  "makeup",
  "skin-care",
  "bridal",
  "nails",
  "facial",
  "grooming",
];

export const STYLIST_IDS = ["amara", "elena", "mira", "noor", "flex"];

export const SERVICE_LABELS = {
  "hair-styling": "Hair Styling",
  "hair-spa": "Hair Spa",
  makeup: "Makeup",
  "skin-care": "Skin Care",
  bridal: "Bridal Services",
  nails: "Nail Services",
  facial: "Facial Treatments",
  grooming: "Premium Grooming",
};

export const STYLIST_LABELS = {
  amara: "Amara V.",
  elena: "Elena R.",
  mira: "Mira K.",
  noor: "Noor S.",
  flex: "First available",
};

/** @param {string} start "10:00" @param {string} end "19:30" @param {number} stepMinutes */
export function generateTimeSlots(start = "10:00", end = "19:30", stepMinutes = 30) {
  const slots = [];
  const [sh, sm] = start.split(":").map(Number);
  const [eh, em] = end.split(":").map(Number);
  let t = sh * 60 + sm;
  const endT = eh * 60 + em;
  while (t <= endT) {
    const h = Math.floor(t / 60);
    const m = t % 60;
    slots.push(`${String(h).padStart(2, "0")}:${String(m).padStart(2, "0")}`);
    t += stepMinutes;
  }
  return slots;
}

export function labelFor(map, id) {
  return map[id] ?? id;
}

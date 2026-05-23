const API_BASE = import.meta.env.VITE_API_URL ?? "";

export async function fetchAvailability(params: {
  date: string;
  stylistId: string;
}) {
  const q = new URLSearchParams(params);
  const res = await fetch(`${API_BASE}/api/bookings/availability?${q}`);
  if (!res.ok) {
    const err = await res.json().catch(() => ({}));
    throw new Error((err as { message?: string }).message ?? "Availability failed");
  }
  return res.json() as Promise<{ slots: string[]; booked: string[] }>;
}

export type BookingPayload = {
  fullName: string;
  email: string;
  phone: string;
  serviceId: string;
  stylistId: string;
  date: string;
  timeSlot: string;
  notes?: string;
};

export async function createBooking(payload: BookingPayload) {
  const res = await fetch(`${API_BASE}/api/bookings`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(payload),
  });
  const data = await res.json().catch(() => ({}));
  if (!res.ok) {
    throw new Error((data as { message?: string }).message ?? "Booking failed");
  }
  return data as { booking: unknown; message: string };
}

export async function adminLogin(password: string) {
  const res = await fetch(`${API_BASE}/api/admin/login`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ password }),
  });
  const data = await res.json().catch(() => ({}));
  if (!res.ok) {
    throw new Error((data as { message?: string }).message ?? "Login failed");
  }
  return data as { token: string; expiresIn: string };
}

export type AdminBooking = {
  id: string;
  fullName: string;
  email: string;
  phone: string;
  serviceId: string;
  serviceLabel: string;
  stylistId: string;
  stylistLabel: string;
  date: string;
  timeSlot: string;
  notes?: string;
  status: "confirmed" | "cancelled";
  createdAt: string;
};

export async function adminFetchBookings(
  token: string,
  params?: { date?: string; status?: string }
) {
  const q = new URLSearchParams();
  if (params?.date) q.set("date", params.date);
  if (params?.status) q.set("status", params.status);
  const qs = q.toString();
  const res = await fetch(`${API_BASE}/api/admin/bookings${qs ? `?${qs}` : ""}`, {
    headers: { Authorization: `Bearer ${token}` },
  });
  const data = await res.json().catch(() => ({}));
  if (!res.ok) {
    throw new Error((data as { message?: string }).message ?? "Could not load bookings");
  }
  return data as { bookings: AdminBooking[]; count: number };
}

export async function adminUpdateBookingStatus(
  token: string,
  id: string,
  status: "confirmed" | "cancelled"
) {
  const res = await fetch(`${API_BASE}/api/admin/bookings/${id}`, {
    method: "PATCH",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${token}`,
    },
    body: JSON.stringify({ status }),
  });
  const data = await res.json().catch(() => ({}));
  if (!res.ok) {
    throw new Error((data as { message?: string }).message ?? "Update failed");
  }
  return data;
}

export async function submitContact(payload: {
  name: string;
  email: string;
  message: string;
}) {
  const res = await fetch(`${API_BASE}/api/contact`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(payload),
  });
  const data = await res.json().catch(() => ({}));
  if (!res.ok) {
    throw new Error((data as { message?: string }).message ?? "Could not send");
  }
  return data;
}

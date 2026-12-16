import { useState } from "react";

const API = "https://6b216c468adfc6ddf4fccb82.mockapi.io/bookings";

export default function useBooking() {
  const [booking, setBooking] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  async function saveBooking(data) {
    setLoading(true);
    setError(null);
    try {
      const res = await fetch(API, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });
      if (!res.ok) throw new Error("فشل الحجز");
      const saved = await res.json();
      setBooking(saved);
      return saved;
    } catch (err) {
      setError(err.message);
      throw err;
    } finally {
      setLoading(false);
    }
  }

  return { booking, loading, error, saveBooking };
}

"use server";

import { FlightSearchQuery } from "@/types";

const BACKEND_URL = process.env.BACKEND_URL;

export async function searchFlights(query: FlightSearchQuery) {
  const res = await fetch(`${BACKEND_URL}/api/search`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(query),
  });
  if (!res.ok) {
    const errorBody = await res.json().catch(() => ({}));
    throw new Error(`Search failed: ${errorBody.message || res.statusText}`);
  }
  return res.json();
}

export async function selectFlight(
  searchId: string,
  selectedFlights: { flUnqiueId: string; fareId: string }[],
) {
  const res = await fetch(`${BACKEND_URL}/api/flight/select`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ searchId, selectedFlights }),
  });
  if (!res.ok) throw new Error("Server: Flight selection failed");
  return res.json();
}

export async function getSelectedFlight(searchId: string) {
  const res = await fetch(
    `${BACKEND_URL}/api/flight/select/${encodeURIComponent(searchId)}`,
  );
  if (!res.ok) throw new Error("Server: Failed to fetch selected flight");
  return res.json();
}

export async function createBooking(
  searchId: string,
  bookingData: {
    fullName: string;
    email: string;
    mobileNumber: string;
  },
) {
  const res = await fetch(
    `${BACKEND_URL}/api/booking/${encodeURIComponent(searchId)}`,
    {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(bookingData),
    },
  );
  if (!res.ok) throw new Error("Server: Booking failed");
  return res.json();
}

export async function searchAirports(query: string) {
  const res = await fetch(
    `${BACKEND_URL}/api/airports?q=${encodeURIComponent(query)}`,
  );
  if (!res.ok) throw new Error("Server: Airport search failed");
  return res.json();
}

import { Booking } from "../models/booking";
import { getSelectedFlightDetails } from "./flight.service";

export const createBooking = async (
  searchId: string, 
  traveller: { fullName: string; email: string; mobileNumber: string }
) => {
  if (!traveller.fullName || !traveller.email || !traveller.mobileNumber) {
    throw new Error("All fields are required for booking");
  }

  if (!searchId) {
    throw new Error("SearchId is required");
  }

  const data = await getSelectedFlightDetails(searchId);

  const bookingData = {
    selectedFlight: data,
    traveller: { 
      fullName: traveller.fullName, 
      email: traveller.email, 
      phone: traveller.mobileNumber 
    },
  };

  return await Booking.create(bookingData);
};

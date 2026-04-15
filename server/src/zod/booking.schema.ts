import { z } from "zod";

const phoneNumberPattern = /^\+?[0-9\s\-()]{7,20}$/;

export const bookingParamsSchema = z.object({
  searchId: z.string().trim().min(1, "searchId is required"),
});

export const bookingBodySchema = z.object({
  fullName: z.string().trim().min(1, "Full name is required"),
  email: z
    .string()
    .trim()
    .email("Please provide a valid email address"),
  mobileNumber: z
    .string()
    .trim()
    .regex(phoneNumberPattern, "Please provide a valid phone number")
    .refine(
      (value) => {
        const digitsOnly = value.replace(/\D/g, "");
        return digitsOnly.length >= 7 && digitsOnly.length <= 15;
      },
      { message: "Phone number must contain 7 to 15 digits" },
    ),
});

export type BookingParams = z.infer<typeof bookingParamsSchema>;
export type BookingBody = z.infer<typeof bookingBodySchema>;

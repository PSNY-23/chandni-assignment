import { z } from "zod";

const phoneNumberPattern = /^\+?[0-9\s\-()]{7,20}$/;

export const bookingFormSchema = z.object({
  firstName: z.string().trim().min(1, "First name is required"),
  lastName: z.string().trim().min(1, "Last name is required"),
  contactEmail: z
    .string()
    .trim()
    .email("Please provide a valid email address"),
  contactPhone: z
    .string()
    .trim()
    .length(10, "Phone number must be exactly 10 characters")
    .regex(phoneNumberPattern, "Please provide a valid phone number")
    .refine(
      (value) => {
        const digitsOnly = value.replace(/\D/g, "");
        return digitsOnly.length >= 7 && digitsOnly.length <= 15;
      },
      { message: "Phone number must contain 7 to 15 digits" },
    ),
});

export type BookingFormInput = z.infer<typeof bookingFormSchema>;
export type BookingFormErrors = Partial<Record<keyof BookingFormInput, string>>;

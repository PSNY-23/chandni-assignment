"use client";

import { useEffect, useState, Suspense } from "react";
import { useSearchParams, useRouter } from "next/navigation";
import { getSelectedFlight, createBooking } from "@/lib/api";
import { TicketSummary } from "@/components/booking/TicketSummary";
import { PassengerForm } from "@/components/booking/PassengerForm";
import { SuccessCard } from "@/components/booking/SuccessCard";
import { ArrowLeft } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  bookingFormSchema,
  BookingFormErrors,
  BookingFormInput,
} from "@/zod/schema";


const BookingContent = () => {
  const searchParams = useSearchParams();
  const router = useRouter();
  const searchId = searchParams.get("searchId") || "";

  const [selections, setSelections] = useState<any[]>([]);
  const [error, setError] = useState("");

  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [contactEmail, setContactEmail] = useState("");
  const [contactPhone, setContactPhone] = useState("");
  const [fieldErrors, setFieldErrors] = useState<BookingFormErrors>({});

  const [submitting, setSubmitting] = useState(false);
  const [bookingResult, setBookingResult] = useState<any>(null);

  useEffect(() => {
    if (!searchId) {
      setError("Session expired. Please select a flight to continue.");
      return;
    }

    getSelectedFlight(searchId)
      .then((res) => {
        const data = res.data;
        if (data && Array.isArray(data)) {
          setSelections(data);
        } else {
          setError("No flight selections found.");
        }
      })
      .catch(() => setError("Unable to load flight details."))
  }, [searchId]);

  const clearFieldError = (field: keyof BookingFormInput) => {
    setFieldErrors((prev) => ({
      ...prev,
      [field]: undefined,
    }));
  };

  const handleFirstNameChange = (value: string) => {
    setFirstName(value);
    clearFieldError("firstName");
    setError("");
  };

  const handleLastNameChange = (value: string) => {
    setLastName(value);
    clearFieldError("lastName");
    setError("");
  };

  const handleContactEmailChange = (value: string) => {
    setContactEmail(value);
    clearFieldError("contactEmail");
    setError("");
  };

  const handleContactPhoneChange = (value: string) => {
    setContactPhone(value);
    clearFieldError("contactPhone");
    setError("");
  };

  const handleSubmit = async () => {
    const parsedBookingForm = bookingFormSchema.safeParse({
      firstName,
      lastName,
      contactEmail,
      contactPhone,
    });

    if (!parsedBookingForm.success) {
      const validationErrors = parsedBookingForm.error.flatten().fieldErrors;
      setFieldErrors({
        firstName: validationErrors.firstName?.[0],
        lastName: validationErrors.lastName?.[0],
        contactEmail: validationErrors.contactEmail?.[0],
        contactPhone: validationErrors.contactPhone?.[0],
      });
      setError("Please correct highlighted fields.");
      return;
    }

    setSubmitting(true);
    setError("");
    setFieldErrors({});

    const validatedBooking = parsedBookingForm.data;

    try {
      const result = await createBooking(searchId, {
        fullName: `${validatedBooking.firstName} ${validatedBooking.lastName}`,
        email: validatedBooking.contactEmail,
        mobileNumber: validatedBooking.contactPhone,
      });

      if (result.success) {
        setBookingResult({
          bookingRef: result.bookingId,
          status: "CONFIRMED",
          totalPrice: selections.reduce(
            (sum, s) => sum + parseFloat(s.fares?.[0]?.price?.CTC || "0"),
            0,
          ),
        });
      }
    } catch (err) {
      setError("Booking failed. Please check connectivity.");
    } finally {
      setSubmitting(false);
    }
  };

  if (error && selections.length === 0) {
    return (
      <div className="flex flex-col min-h-[50vh] items-center justify-center p-6 text-center">
        <p className="text-sm uppercase tracking-widest text-muted-foreground mb-4">{error}</p>
        <button onClick={() => router.push("/")} className="px-6 py-2 bg-primary text-primary-foreground text-xs font-bold uppercase tracking-widest border-2">
          Return Home
        </button>
      </div>
    );
  }

  if (selections.length === 0 && !error) {
    return (
      <div className="flex flex-col min-h-[50vh] items-center justify-center p-6 text-center">
        <p className="text-sm uppercase tracking-widest text-muted-foreground animate-pulse">Loading Flight Options...</p>
      </div>
    );
  }

  if (bookingResult)
    return (
      <SuccessCard
        bookingResult={bookingResult}
        email={contactEmail}
        segments={selections[0]?.flights || []}
        selections={selections}
      />
    );

  const totalCTC = selections.reduce(
    (sum, s) => sum + parseFloat(s.fares?.[0]?.price?.CTC || "0"),
    0,
  );

  return (
    <div className="flex flex-col min-h-screen antialiased font-outfit">
      <main className="grow pt-6 md:pt-10 pb-20 px-4 md:px-8 max-w-6xl mx-auto w-full">
        <div className="flex flex-col md:flex-row justify-between md:items-end gap-4 mb-8">
          <div>
            <Button
              onClick={() => router.back()}
              className="flex items-center gap-2 text-[10px] font-bold text-muted-foreground hover:text-primary transition-all mb-2 uppercase tracking-widest"
            >
              <ArrowLeft className="w-3 h-3" />
              Return to Search
            </Button>
            <h1 className="text-3xl md:text-4xl tracking-tighter leading-none uppercase">
              Checkout
            </h1>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-10">
          <TicketSummary selections={selections} totalCTC={totalCTC} />
          <PassengerForm
            state={{ firstName, lastName, contactEmail, contactPhone }}
            setters={{
              setFirstName: handleFirstNameChange,
              setLastName: handleLastNameChange,
              setContactEmail: handleContactEmailChange,
              setContactPhone: handleContactPhoneChange,
            }}
            onSubmit={handleSubmit}
            submitting={submitting}
            error={error}
            fieldErrors={fieldErrors}
          />
        </div>
      </main>
    </div>
  );
}

export default function Page() {
  return (
    <Suspense fallback={
      <div className="flex min-h-screen items-center justify-center">
        <div className="text-sm uppercase tracking-widest text-muted-foreground animate-pulse">Loading Booking Session...</div>
      </div>
    }>
      <BookingContent />
    </Suspense>
  );
}

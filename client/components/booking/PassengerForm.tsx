import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Loader2, AlertCircle, User } from "lucide-react";
import { cn } from "@/lib/utils";
import { BookingFormErrors, BookingFormInput } from "@/zod/schema";

type PassengerFormSetters = {
  setFirstName: (value: string) => void;
  setLastName: (value: string) => void;
  setContactEmail: (value: string) => void;
  setContactPhone: (value: string) => void;
};

type PassengerFormProps = {
  state: BookingFormInput;
  setters: PassengerFormSetters;
  onSubmit: () => void;
  submitting: boolean;
  error: string;
  fieldErrors: BookingFormErrors;
};

export const PassengerForm = ({
  state,
  setters,
  onSubmit,
  submitting,
  error,
  fieldErrors,
}: PassengerFormProps) => (
  <div className="lg:col-span-7 space-y-6">
    <section className="bg-white border-2 border-slate-200 p-6 md:p-8 space-y-8 shadow-sm">
      <div className="flex items-center gap-3">
        <User className="w-5 h-5 text-primary" />
        <h3 className="text-sm uppercase tracking-[0.2em] font-bold">
          Contact Information
        </h3>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        <div className="space-y-1.5">
          <label className="text-[10px] uppercase tracking-widest text-muted-foreground font-bold">
            First Name
          </label>
          <Input
            value={state.firstName}
            onChange={(e) => setters.setFirstName(e.target.value)}
            placeholder="e.g. PANKAJ"
            className={cn(
              "h-12 px-3 text-lg uppercase bg-slate-50 focus:bg-white rounded-none transition-colors",
              fieldErrors.firstName ? "border-red-500" : "border-slate-200",
            )}
            aria-invalid={Boolean(fieldErrors.firstName)}
            required
          />
          {fieldErrors.firstName && (
            <p className="text-[11px] font-bold text-red-600 tracking-tight">
              {fieldErrors.firstName}
            </p>
          )}
        </div>
        <div className="space-y-1.5">
          <label className="text-[10px] uppercase tracking-widest text-muted-foreground font-bold">
            Last Name
          </label>
          <Input
            value={state.lastName}
            onChange={(e) => setters.setLastName(e.target.value)}
            placeholder="e.g. KUMAR"
            className={cn(
              "h-12 px-3 text-lg uppercase bg-slate-50 focus:bg-white rounded-none transition-colors",
              fieldErrors.lastName ? "border-red-500" : "border-slate-200",
            )}
            aria-invalid={Boolean(fieldErrors.lastName)}
            required
          />
          {fieldErrors.lastName && (
            <p className="text-[11px] font-bold text-red-600 tracking-tight">
              {fieldErrors.lastName}
            </p>
          )}
        </div>
        <div className="md:col-span-2 space-y-1.5">
          <label className="text-[10px] uppercase tracking-widest text-muted-foreground font-bold">
            Email Address
          </label>
          <Input
            type="email"
            value={state.contactEmail}
            onChange={(e) => setters.setContactEmail(e.target.value)}
            className={cn(
              "h-12 text-md rounded-none bg-slate-50",
              fieldErrors.contactEmail ? "border-red-500" : "border-slate-200",
            )}
            aria-invalid={Boolean(fieldErrors.contactEmail)}
            required
          />
          {fieldErrors.contactEmail && (
            <p className="text-[11px] font-bold text-red-600 tracking-tight">
              {fieldErrors.contactEmail}
            </p>
          )}
        </div>
        <div className="md:col-span-2 space-y-1.5">
          <label className="text-[10px] uppercase tracking-widest text-muted-foreground font-bold">
            Mobile Number
          </label>
          <Input
            type="tel"
            value={state.contactPhone}
            onChange={(e) => setters.setContactPhone(e.target.value)}
            className={cn(
              "h-12 text-md rounded-none bg-slate-50",
              fieldErrors.contactPhone ? "border-red-500" : "border-slate-200",
            )}
            aria-invalid={Boolean(fieldErrors.contactPhone)}
            inputMode="tel"
            required
          />
          {fieldErrors.contactPhone && (
            <p className="text-[11px] font-bold text-red-600 tracking-tight">
              {fieldErrors.contactPhone}
            </p>
          )}
        </div>
      </div>
    </section>

    {error && (
      <div className="bg-red-50 border border-red-200 p-4 flex items-center gap-3">
        <AlertCircle className="w-4 h-4 text-red-500" />
        <p className="text-[11px] font-bold text-red-600 uppercase tracking-tight">
          {error}
        </p>
      </div>
    )}

    <Button
      onClick={onSubmit}
      disabled={submitting}
      className="w-full h-16 bg-primary text-white text-md uppercase tracking-[0.3em] rounded-none hover:bg-primary/90 transition-all active:scale-[0.99] flex items-center justify-center gap-3 shadow-xl"
    >
      {submitting ? (
        <Loader2 className="w-5 h-5 animate-spin" />
      ) : (
        "Confirm & Pay"
      )}
    </Button>

    <p className="text-[10px] font-bold text-muted-foreground/50 uppercase tracking-[0.2em] text-center">
      Secure 256-bit SSL Encrypted Transaction
    </p>
  </div>
);

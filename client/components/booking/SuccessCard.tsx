import { CheckCircle2, Plane, Printer, Mail } from "lucide-react";
import { Badge } from "../ui/badge";
import { formatPrice } from "@/utils/helper";
import { Button } from "../ui/button";
import { Card } from "../ui/card";

export const SuccessCard = ({
  bookingResult,
  email,
  segments,
  selections,
}: any) => (
  <Card className="w-full max-w-2xl mx-auto my-6 overflow-hidden border-t-4 border-t-green-500 shadow-lg">
    {/* Header / Success Message */}
    <div className="text-center pt-8 pb-6 px-4 space-y-3 bg-slate-50/50">
      <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-green-100 mb-2">
        <CheckCircle2 className="w-8 h-8 text-green-600" />
      </div>
      <h1 className="text-2xl font-bold uppercase tracking-tight text-slate-900">
        Booking Confirmed
      </h1>
      <div className="flex items-center justify-center gap-2 text-muted-foreground">
        <Mail className="w-4 h-4" />
        <p className="text-sm sm:text-base">
          Details sent to{" "}
          <span className="font-medium text-slate-900">{email}</span>
        </p>
      </div>
    </div>

    {/* Ticket Info Section */}
    <div className="p-6 space-y-8">
      {/* Reference & Status */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 pb-6 border-b border-dashed">
        <div className="space-y-1">
          <p className="text-[10px] font-semibold text-muted-foreground uppercase tracking-widest">
            Booking Reference
          </p>
          <p className="text-2xl lg:text-3xl font-mono font-bold text-primary tracking-tighter">
            {bookingResult.bookingRef}
          </p>
        </div>
        <div className="flex flex-col items-start sm:items-end gap-2">
          <p className="text-[10px] font-semibold text-muted-foreground uppercase tracking-widest">
            Status
          </p>
          <Badge
            variant="outline"
            className="bg-green-50 text-green-700 border-green-200 rounded-md px-3 py-1 uppercase text-[11px] font-bold"
          >
            {bookingResult.status}
          </Badge>
        </div>
      </div>

      {/* Flight Details Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-8 py-2">
        <div className="space-y-3">
          <p className="text-[10px] font-semibold text-muted-foreground uppercase tracking-widest">
            Flight Route
          </p>
          <div className="flex items-center gap-4">
            <div className="flex flex-col">
              <span className="text-2xl font-bold leading-none">
                {segments[0]?.departureAirport.code}
              </span>
            </div>
            <div className="flex flex-col items-center gap-1 grow">
              <div className="h-[2px] w-full bg-slate-200 relative">
                <Plane className="w-4 h-4 text-primary absolute left-1/2 -top-2 -translate-x-1/2 bg-white px-1 rotate-90" />
              </div>
            </div>
            <div className="flex flex-col text-right">
              <span className="text-2xl font-bold leading-none">
                {segments[segments.length - 1]?.arrivalAirport.code}
              </span>
            </div>
          </div>
        </div>

        <div className="space-y-3 sm:text-right">
          <p className="text-[10px] font-semibold text-muted-foreground uppercase tracking-widest">
            Total Amount Paid
          </p>
          <p className="text-3xl font-bold text-slate-900">
            {formatPrice(bookingResult.totalPrice)}
          </p>
        </div>
      </div>

      {/* Action Buttons */}
      <div className="pt-4 flex flex-col gap-3">
        <Button
          onClick={() => window.print()}
          variant="default"
          className="w-full h-12 rounded-lg uppercase font-bold text-xs tracking-[0.2em] shadow-sm"
        >
          <Printer className="w-4 h-4 mr-2" />
          Print Receipt
        </Button>
        <p className="text-[10px] text-center text-muted-foreground">
          Please present this digital or printed receipt at the check-in
          counter.
        </p>
      </div>
    </div>
  </Card>
);

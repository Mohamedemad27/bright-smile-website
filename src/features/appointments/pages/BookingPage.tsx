import { useState, useMemo, useEffect } from "react";
import { useTranslation } from "react-i18next";
import { useNavigate, useLocation } from "react-router";
import { ArrowLeft, CalendarDays, Clock, FileText } from "lucide-react";
import { format, addDays } from "date-fns";
import { toast } from "sonner";

import { LoadingSpinner } from "@/shared/components";
import { Button, Card, Checkbox } from "@/shared/ui";
import { useCreateAppointment } from "@/features/appointments/hooks";
import type { DoctorService } from "@/features/doctors/types";

/* ───── Types ───── */

interface BookingLocationState {
  doctorId: string;
  doctorName: string;
  services: DoctorService[];
}

/* ───── Time slots ───── */

const TIME_SLOTS = [
  "09:00 AM",
  "10:00 AM",
  "11:00 AM",
  "12:00 PM",
  "01:00 PM",
  "02:00 PM",
  "03:00 PM",
  "04:00 PM",
  "05:00 PM",
];

/* ───── Main Page ───── */

export default function BookingPage() {
  const { t } = useTranslation();
  const navigate = useNavigate();
  const location = useLocation();
  const createAppointment = useCreateAppointment();

  const state = location.state as BookingLocationState | null;

  // Redirect if no doctor detail passed
  useEffect(() => {
    if (!state?.doctorId) {
      navigate("/services", { replace: true });
    }
  }, [state, navigate]);

  const [selectedServices, setSelectedServices] = useState<Set<string>>(
    new Set(),
  );
  const [selectedDate, setSelectedDate] = useState("");
  const [selectedTime, setSelectedTime] = useState("");
  const [notes, setNotes] = useState("");

  // Date bounds
  const minDate = format(addDays(new Date(), 1), "yyyy-MM-dd");
  const maxDate = format(addDays(new Date(), 90), "yyyy-MM-dd");

  // Calculate total price
  const totalPrice = useMemo(() => {
    if (!state?.services) return 0;
    return state.services
      .filter((svc) => selectedServices.has(svc.id))
      .reduce((sum, svc) => sum + svc.price, 0);
  }, [selectedServices, state?.services]);

  const toggleService = (id: string) => {
    setSelectedServices((prev) => {
      const next = new Set(prev);
      if (next.has(id)) {
        next.delete(id);
      } else {
        next.add(id);
      }
      return next;
    });
  };

  const canSubmit =
    selectedServices.size > 0 && selectedDate && selectedTime;

  const handleSubmit = () => {
    if (!state || !canSubmit) return;

    createAppointment.mutate(
      {
        doctor_id: state.doctorId,
        service_ids: Array.from(selectedServices),
        date: selectedDate,
        time_slot: selectedTime,
        notes: notes || undefined,
      },
      {
        onSuccess: () => {
          toast.success(
            t("booking.success", {
              defaultValue: "Appointment booked successfully!",
            }),
          );
          navigate("/appointments");
        },
        onError: () => {
          toast.error(
            t("booking.error", {
              defaultValue: "Failed to book appointment. Please try again.",
            }),
          );
        },
      },
    );
  };

  if (!state) {
    return (
      <div className="flex items-center justify-center py-16">
        <LoadingSpinner size={32} />
      </div>
    );
  }

  return (
    <div className="flex flex-col gap-6 pb-8">
      {/* Header */}
      <div className="flex items-center gap-3">
        <button
          onClick={() => navigate(-1)}
          className="flex items-center justify-center w-10 h-10 rounded-full hover:bg-muted transition-colors cursor-pointer"
          aria-label={t("common.back", { defaultValue: "Go back" })}
        >
          <ArrowLeft size={20} className="text-text-primary" />
        </button>
        <h1 className="text-2xl font-bold font-heading text-text-primary">
          {t("booking.title", { defaultValue: "Book Appointment" })}
        </h1>
      </div>

      {/* Doctor info header */}
      <Card padding="p-4" className="flex items-center gap-3">
        <div className="w-12 h-12 rounded-full bg-primary-50 flex items-center justify-center shrink-0">
          <span className="text-lg font-bold text-primary">
            {state.doctorName.charAt(0)}
          </span>
        </div>
        <div>
          <p className="text-sm font-semibold text-text-primary font-heading">
            {state.doctorName}
          </p>
          <p className="text-xs text-text-secondary">
            {t("booking.doctorLabel", { defaultValue: "Your doctor" })}
          </p>
        </div>
      </Card>

      {/* Service selection */}
      <div className="flex flex-col gap-3">
        <h2 className="text-base font-semibold font-heading text-text-primary">
          {t("booking.selectServices", { defaultValue: "Select Services" })}
        </h2>
        <div className="flex flex-col gap-2">
          {state.services.map((svc) => (
            <Card key={svc.id} padding="p-3">
              <div className="flex items-center justify-between">
                <Checkbox
                  checked={selectedServices.has(svc.id)}
                  onChange={() => toggleService(svc.id)}
                  label={svc.name}
                />
                <span className="text-sm font-semibold text-primary shrink-0 ms-3">
                  ${Number(svc.price).toFixed(2)}
                </span>
              </div>
            </Card>
          ))}
        </div>
      </div>

      {/* Date picker */}
      <div className="flex flex-col gap-3">
        <h2 className="text-base font-semibold font-heading text-text-primary inline-flex items-center gap-2">
          <CalendarDays size={18} className="text-primary" />
          {t("booking.selectDate", { defaultValue: "Select Date" })}
        </h2>
        <input
          type="date"
          value={selectedDate}
          onChange={(e) => setSelectedDate(e.target.value)}
          min={minDate}
          max={maxDate}
          className="w-full h-[52px] rounded-2xl border border-border-default bg-surface text-text-primary px-4 text-sm focus:outline-none focus:ring-2 focus:ring-primary/30 focus:border-primary transition-colors"
        />
      </div>

      {/* Time slot picker */}
      <div className="flex flex-col gap-3">
        <h2 className="text-base font-semibold font-heading text-text-primary inline-flex items-center gap-2">
          <Clock size={18} className="text-primary" />
          {t("booking.selectTime", { defaultValue: "Select Time" })}
        </h2>
        <div className="grid grid-cols-3 gap-2">
          {TIME_SLOTS.map((slot) => {
            const isSelected = selectedTime === slot;
            return (
              <button
                key={slot}
                type="button"
                onClick={() => setSelectedTime(slot)}
                className={[
                  "px-3 py-3 rounded-xl text-sm font-medium transition-colors cursor-pointer text-center",
                  isSelected
                    ? "bg-primary text-white shadow-button"
                    : "bg-surface border border-border-default text-text-secondary hover:bg-muted",
                ].join(" ")}
              >
                {slot}
              </button>
            );
          })}
        </div>
      </div>

      {/* Notes */}
      <div className="flex flex-col gap-3">
        <h2 className="text-base font-semibold font-heading text-text-primary inline-flex items-center gap-2">
          <FileText size={18} className="text-primary" />
          {t("booking.notes", { defaultValue: "Notes (Optional)" })}
        </h2>
        <textarea
          value={notes}
          onChange={(e) => setNotes(e.target.value)}
          placeholder={t("booking.notesPlaceholder", {
            defaultValue: "Any additional notes for the doctor...",
          })}
          rows={3}
          className="w-full rounded-2xl border border-border-default bg-surface text-text-primary placeholder:text-muted-foreground p-4 text-sm resize-none focus:outline-none focus:ring-2 focus:ring-primary/30 focus:border-primary transition-colors"
        />
      </div>

      {/* Price summary */}
      <Card padding="p-4" className="flex items-center justify-between">
        <span className="text-sm text-text-secondary">
          {t("booking.total", { defaultValue: "Total Price" })}
        </span>
        <span className="text-xl font-bold text-primary font-heading">
          ${Number(totalPrice).toFixed(2)}
        </span>
      </Card>

      {/* Submit */}
      <Button
        fullWidth
        disabled={!canSubmit}
        loading={createAppointment.isPending}
        onClick={handleSubmit}
      >
        {t("booking.confirm", { defaultValue: "Confirm Booking" })}
      </Button>
    </div>
  );
}

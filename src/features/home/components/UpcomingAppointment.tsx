import { useTranslation } from "react-i18next";
import { useNavigate } from "react-router";
import { Calendar, Clock, CalendarPlus } from "lucide-react";
import { format, parseISO } from "date-fns";

import { GlassCard, SectionTitle } from "@/shared/components";
import { Badge, Button } from "@/shared/ui";
import { useUpcomingAppointment } from "@/features/appointments/hooks";

function AppointmentSkeleton() {
  return (
    <div className="flex gap-4 animate-pulse">
      <div className="w-14 h-14 rounded-xl bg-muted shrink-0" />
      <div className="flex flex-col gap-2 flex-1">
        <div className="h-4 bg-muted rounded w-1/2" />
        <div className="h-3 bg-muted rounded w-1/3" />
        <div className="h-3 bg-muted rounded w-1/4" />
      </div>
    </div>
  );
}

export function UpcomingAppointment() {
  const { t } = useTranslation();
  const navigate = useNavigate();
  const { data: appointment, isLoading } = useUpcomingAppointment();

  return (
    <div className="flex flex-col gap-3">
      <SectionTitle>
        {t("home.upcoming.title", { defaultValue: "Upcoming Appointment" })}
      </SectionTitle>

      {isLoading ? (
        <GlassCard>
          <AppointmentSkeleton />
        </GlassCard>
      ) : appointment ? (
        <GlassCard
          className="cursor-pointer hover:shadow-hover transition-shadow duration-300"
          onClick={() => navigate("/appointments")}
        >
          <div className="flex gap-4">
            {/* Doctor image placeholder */}
            <div className="w-14 h-14 rounded-xl bg-primary-50 flex items-center justify-center shrink-0 overflow-hidden">
              {appointment.doctor_image ? (
                <img
                  src={appointment.doctor_image}
                  alt={appointment.doctor_name}
                  className="w-full h-full object-cover"
                />
              ) : (
                <span className="text-lg font-bold text-primary">
                  {appointment.doctor_name.charAt(0)}
                </span>
              )}
            </div>

            <div className="flex flex-col gap-1.5 flex-1 min-w-0">
              <div className="flex items-center justify-between gap-2">
                <p className="text-sm font-semibold text-text-primary font-heading truncate">
                  {appointment.doctor_name}
                </p>
                <Badge variant={appointment.status}>
                  {t(`appointment.status.${appointment.status}`, {
                    defaultValue: appointment.status,
                  })}
                </Badge>
              </div>

              <div className="flex items-center gap-3 text-xs text-text-secondary">
                <span className="inline-flex items-center gap-1">
                  <Calendar size={14} />
                  {format(parseISO(appointment.date), "MMM d, yyyy")}
                </span>
                <span className="inline-flex items-center gap-1">
                  <Clock size={14} />
                  {appointment.time_slot}
                </span>
              </div>
            </div>
          </div>
        </GlassCard>
      ) : (
        <GlassCard className="flex flex-col items-center gap-3 py-8">
          <div className="flex items-center justify-center w-12 h-12 rounded-full bg-muted text-muted-foreground">
            <CalendarPlus size={24} />
          </div>
          <p className="text-sm text-text-secondary text-center">
            {t("home.upcoming.empty", {
              defaultValue: "No upcoming appointments",
            })}
          </p>
          <Button
            variant="primary"
            size="sm"
            onClick={() => navigate("/services")}
          >
            {t("home.upcoming.cta", {
              defaultValue: "Book your first appointment",
            })}
          </Button>
        </GlassCard>
      )}
    </div>
  );
}

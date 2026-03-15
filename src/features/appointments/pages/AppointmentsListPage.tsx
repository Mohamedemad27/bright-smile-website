import { useState, useMemo } from "react";
import { useTranslation } from "react-i18next";
import { useNavigate } from "react-router";
import { ArrowLeft, Calendar, Clock, Stethoscope } from "lucide-react";
import { format, parseISO } from "date-fns";

import { LoadingSpinner, ErrorDisplay, EmptyState } from "@/shared/components";
import { Button, Badge, Card, Tabs, Modal } from "@/shared/ui";
import { useAppointments, useUpdateStatus } from "@/features/appointments/hooks";
import type { Appointment } from "@/features/appointments/types";
import { toast } from "sonner";

/* ───── Appointment Card ───── */

function AppointmentCard({
  appointment,
  onCancel,
}: {
  appointment: Appointment;
  onCancel: (id: string) => void;
}) {
  const { t } = useTranslation();
  const isActive =
    appointment.status === "pending" || appointment.status === "confirmed";

  return (
    <Card padding="p-4" className="flex flex-col gap-4">
      {/* Doctor row */}
      <div className="flex items-center gap-3">
        <div className="w-12 h-12 rounded-full bg-primary-50 flex items-center justify-center overflow-hidden shrink-0">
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

        <div className="flex-1 min-w-0">
          <p className="text-sm font-semibold text-text-primary font-heading truncate">
            {appointment.doctor_name}
          </p>
          <div className="flex items-center gap-3 mt-1 text-xs text-text-secondary">
            <span className="inline-flex items-center gap-1">
              <Calendar size={12} />
              {format(parseISO(appointment.date), "MMM d, yyyy")}
            </span>
            <span className="inline-flex items-center gap-1">
              <Clock size={12} />
              {appointment.time_slot}
            </span>
          </div>
        </div>

        <Badge variant={appointment.status}>
          {t(`appointments.status.${appointment.status}`, {
            defaultValue: appointment.status,
          })}
        </Badge>
      </div>

      {/* Services */}
      {appointment.services.length > 0 && (
        <div className="flex flex-wrap gap-2">
          {appointment.services.map((svc) => (
            <span
              key={svc.id}
              className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg text-xs bg-muted text-text-secondary"
            >
              <Stethoscope size={12} />
              {svc.name}
            </span>
          ))}
        </div>
      )}

      {/* Footer: price + cancel */}
      <div className="flex items-center justify-between pt-2 border-t border-border-default">
        <span className="text-sm font-semibold text-primary">
          ${Number(appointment.total_price).toFixed(2)}
        </span>

        {isActive && (
          <Button
            variant="danger"
            size="sm"
            onClick={() => onCancel(appointment.id)}
          >
            {t("appointments.cancel", { defaultValue: "Cancel" })}
          </Button>
        )}
      </div>
    </Card>
  );
}

/* ───── Main Page ───── */

export default function AppointmentsListPage() {
  const { t } = useTranslation();
  const navigate = useNavigate();
  const { data: appointments = [], isLoading, error, refetch } = useAppointments();
  const updateStatus = useUpdateStatus();

  const [activeTab, setActiveTab] = useState("upcoming");
  const [cancelId, setCancelId] = useState<string | null>(null);

  const tabs = useMemo(
    () => [
      {
        label: t("appointments.upcoming", { defaultValue: "Upcoming" }),
        value: "upcoming",
      },
      {
        label: t("appointments.past", { defaultValue: "Past" }),
        value: "past",
      },
    ],
    [t],
  );

  const upcomingStatuses = new Set(["pending", "confirmed"]);
  const pastStatuses = new Set(["completed", "cancelled"]);

  const filtered = useMemo(() => {
    const statusSet = activeTab === "upcoming" ? upcomingStatuses : pastStatuses;
    return appointments.filter((a) => statusSet.has(a.status));
  }, [appointments, activeTab]);

  const handleCancel = () => {
    if (!cancelId) return;
    updateStatus.mutate(
      { id: cancelId, status: "cancelled" },
      {
        onSuccess: () => {
          toast.success(
            t("appointments.cancelSuccess", {
              defaultValue: "Appointment cancelled successfully",
            }),
          );
          setCancelId(null);
        },
        onError: () => {
          toast.error(
            t("appointments.cancelError", {
              defaultValue: "Failed to cancel appointment",
            }),
          );
        },
      },
    );
  };

  return (
    <div className="flex flex-col gap-5 pb-8">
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
          {t("appointments.title", { defaultValue: "Appointments" })}
        </h1>
      </div>

      {/* Tabs */}
      <Tabs tabs={tabs} activeTab={activeTab} onChange={setActiveTab} />

      {/* Content */}
      {isLoading ? (
        <div className="flex items-center justify-center py-16">
          <LoadingSpinner size={32} />
        </div>
      ) : error ? (
        <ErrorDisplay
          message={t("appointments.loadError", {
            defaultValue: "Failed to load appointments",
          })}
          onRetry={() => void refetch()}
        />
      ) : filtered.length === 0 ? (
        <EmptyState
          icon={<Calendar size={28} />}
          title={
            activeTab === "upcoming"
              ? t("appointments.noUpcoming", {
                  defaultValue: "No upcoming appointments",
                })
              : t("appointments.noPast", {
                  defaultValue: "No past appointments",
                })
          }
          description={
            activeTab === "upcoming"
              ? t("appointments.noUpcomingDesc", {
                  defaultValue:
                    "Book an appointment with a doctor to get started.",
                })
              : t("appointments.noPastDesc", {
                  defaultValue: "Your completed and cancelled appointments will appear here.",
                })
          }
        />
      ) : (
        <div className="flex flex-col gap-4">
          {filtered.map((appt) => (
            <AppointmentCard
              key={appt.id}
              appointment={appt}
              onCancel={(id) => setCancelId(id)}
            />
          ))}
        </div>
      )}

      {/* Cancel Confirmation Modal */}
      <Modal
        open={cancelId !== null}
        onClose={() => setCancelId(null)}
        title={t("appointments.cancelTitle", {
          defaultValue: "Cancel Appointment",
        })}
      >
        <div className="flex flex-col gap-5">
          <p className="text-sm text-text-secondary">
            {t("appointments.cancelConfirm", {
              defaultValue:
                "Are you sure you want to cancel this appointment? This action cannot be undone.",
            })}
          </p>
          <div className="flex gap-3">
            <Button
              variant="ghost"
              size="sm"
              className="flex-1"
              onClick={() => setCancelId(null)}
            >
              {t("common.no", { defaultValue: "No, Keep It" })}
            </Button>
            <Button
              variant="danger"
              size="sm"
              className="flex-1"
              loading={updateStatus.isPending}
              onClick={handleCancel}
            >
              {t("common.yes", { defaultValue: "Yes, Cancel" })}
            </Button>
          </div>
        </div>
      </Modal>
    </div>
  );
}

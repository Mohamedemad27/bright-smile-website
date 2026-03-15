import { useState, useMemo } from "react";
import { useTranslation } from "react-i18next";
import { useNavigate } from "react-router";
import { ArrowLeft, Calendar, Clock, MessageSquare } from "lucide-react";
import { format, parseISO } from "date-fns";
import { toast } from "sonner";

import { LoadingSpinner, ErrorDisplay, EmptyState } from "@/shared/components";
import { Button, Badge, Card, Modal, StarRating } from "@/shared/ui";
import { useAppointments, useSubmitReview } from "@/features/appointments/hooks";
import type { Appointment } from "@/features/appointments/types";

/* ───── History Card ───── */

function HistoryCard({
  appointment,
  onReview,
}: {
  appointment: Appointment;
  onReview: (id: string) => void;
}) {
  const { t } = useTranslation();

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

      {/* Review button */}
      {!appointment.has_review && (
        <div className="pt-2 border-t border-border-default">
          <Button
            variant="secondary"
            size="sm"
            leftIcon={<MessageSquare size={16} />}
            onClick={() => onReview(appointment.id)}
          >
            {t("appointments.leaveReview", { defaultValue: "Leave Review" })}
          </Button>
        </div>
      )}
    </Card>
  );
}

/* ───── Review Modal ───── */

function ReviewModal({
  open,
  onClose,
  appointmentId,
}: {
  open: boolean;
  onClose: () => void;
  appointmentId: string | null;
}) {
  const { t } = useTranslation();
  const submitReview = useSubmitReview();
  const [rating, setRating] = useState(0);
  const [comment, setComment] = useState("");

  const handleSubmit = () => {
    if (!appointmentId || rating === 0) return;

    submitReview.mutate(
      { id: appointmentId, data: { rating, comment } },
      {
        onSuccess: () => {
          toast.success(
            t("appointments.reviewSuccess", {
              defaultValue: "Review submitted successfully!",
            }),
          );
          setRating(0);
          setComment("");
          onClose();
        },
        onError: () => {
          toast.error(
            t("appointments.reviewError", {
              defaultValue: "Failed to submit review",
            }),
          );
        },
      },
    );
  };

  return (
    <Modal
      open={open}
      onClose={() => {
        setRating(0);
        setComment("");
        onClose();
      }}
      title={t("appointments.reviewTitle", { defaultValue: "Leave a Review" })}
    >
      <div className="flex flex-col gap-5">
        {/* Star rating */}
        <div className="flex flex-col gap-2">
          <label className="text-sm font-medium text-text-primary font-heading">
            {t("appointments.rating", { defaultValue: "Rating" })}
          </label>
          <StarRating value={rating} onChange={setRating} size={32} />
        </div>

        {/* Comment */}
        <div className="flex flex-col gap-2">
          <label
            htmlFor="review-comment"
            className="text-sm font-medium text-text-primary font-heading"
          >
            {t("appointments.comment", { defaultValue: "Comment" })}
          </label>
          <textarea
            id="review-comment"
            value={comment}
            onChange={(e) => setComment(e.target.value)}
            placeholder={t("appointments.commentPlaceholder", {
              defaultValue: "Share your experience...",
            })}
            rows={4}
            className="w-full rounded-2xl border border-border-default bg-surface text-text-primary placeholder:text-muted-foreground p-4 text-sm resize-none focus:outline-none focus:ring-2 focus:ring-primary/30 focus:border-primary transition-colors"
          />
        </div>

        {/* Submit */}
        <Button
          fullWidth
          loading={submitReview.isPending}
          disabled={rating === 0}
          onClick={handleSubmit}
        >
          {t("appointments.submitReview", { defaultValue: "Submit Review" })}
        </Button>
      </div>
    </Modal>
  );
}

/* ───── Main Page ───── */

export default function HistoryPage() {
  const { t } = useTranslation();
  const navigate = useNavigate();
  const { data: appointments = [], isLoading, error, refetch } = useAppointments();

  const [reviewId, setReviewId] = useState<string | null>(null);

  const completedAppointments = useMemo(
    () => appointments.filter((a) => a.status === "completed"),
    [appointments],
  );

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
          {t("appointments.history", { defaultValue: "History" })}
        </h1>
      </div>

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
      ) : completedAppointments.length === 0 ? (
        <EmptyState
          icon={<Calendar size={28} />}
          title={t("appointments.noHistory", {
            defaultValue: "No completed appointments",
          })}
          description={t("appointments.noHistoryDesc", {
            defaultValue:
              "Your completed appointments will appear here after your visit.",
          })}
        />
      ) : (
        <div className="flex flex-col gap-4">
          {completedAppointments.map((appt) => (
            <HistoryCard
              key={appt.id}
              appointment={appt}
              onReview={(id) => setReviewId(id)}
            />
          ))}
        </div>
      )}

      {/* Review Modal */}
      <ReviewModal
        open={reviewId !== null}
        onClose={() => setReviewId(null)}
        appointmentId={reviewId}
      />
    </div>
  );
}

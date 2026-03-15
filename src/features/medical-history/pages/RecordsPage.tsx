import { useState } from "react";
import { useTranslation } from "react-i18next";
import { useNavigate } from "react-router";
import { ArrowLeft, ClipboardList, Save } from "lucide-react";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { format, parseISO } from "date-fns";
import { toast } from "sonner";

import { LoadingSpinner, ErrorDisplay, EmptyState } from "@/shared/components";
import { Button, Checkbox } from "@/shared/ui";
import {
  useMedicalHistory,
  useCreateMedicalHistory,
  useUpdateMedicalHistory,
} from "@/features/medical-history/hooks";
import type { MedicalHistoryData } from "@/features/medical-history/types";

/* ───── Schema ───── */

const schema = z.object({
  diabetes: z.boolean(),
  heart_disease: z.boolean(),
  blood_pressure: z.boolean(),
  allergies: z.boolean(),
  bleeding_disorders: z.boolean(),
  asthma: z.boolean(),
  pregnancy: z.boolean(),
  smoking: z.boolean(),
  previous_dental_surgery: z.boolean(),
  notes: z.string().optional(),
});

type FormValues = z.infer<typeof schema>;

/* ───── Condition keys with labels ───── */

const CONDITIONS = [
  { key: "diabetes", labelKey: "medicalHistory.diabetes" },
  { key: "heart_disease", labelKey: "medicalHistory.heartDisease" },
  { key: "blood_pressure", labelKey: "medicalHistory.bloodPressure" },
  { key: "allergies", labelKey: "medicalHistory.allergies" },
  { key: "bleeding_disorders", labelKey: "medicalHistory.bleedingDisorders" },
  { key: "asthma", labelKey: "medicalHistory.asthma" },
  { key: "pregnancy", labelKey: "medicalHistory.pregnancy" },
  { key: "smoking", labelKey: "medicalHistory.smoking" },
  {
    key: "previous_dental_surgery",
    labelKey: "medicalHistory.previousDentalSurgery",
  },
] as const;

const CONDITION_DEFAULTS: Record<string, string> = {
  "medicalHistory.diabetes": "Diabetes",
  "medicalHistory.heartDisease": "Heart Disease",
  "medicalHistory.bloodPressure": "Blood Pressure",
  "medicalHistory.allergies": "Allergies",
  "medicalHistory.bleedingDisorders": "Bleeding Disorders",
  "medicalHistory.asthma": "Asthma",
  "medicalHistory.pregnancy": "Pregnancy",
  "medicalHistory.smoking": "Smoking",
  "medicalHistory.previousDentalSurgery": "Previous Dental Surgery",
};

/* ───── Form Component ───── */

function RecordsForm({
  defaultValues,
  isExisting,
  updatedAt,
}: {
  defaultValues: FormValues;
  isExisting: boolean;
  updatedAt?: string;
}) {
  const { t } = useTranslation();
  const createHistory = useCreateMedicalHistory();
  const updateHistory = useUpdateMedicalHistory();

  const {
    register,
    handleSubmit,
    formState: { isDirty },
  } = useForm<FormValues>({
    resolver: zodResolver(schema),
    defaultValues,
  });

  const isPending = createHistory.isPending || updateHistory.isPending;

  const onSubmit = (data: FormValues) => {
    const payload: MedicalHistoryData = {
      diabetes: data.diabetes,
      heart_disease: data.heart_disease,
      blood_pressure: data.blood_pressure,
      allergies: data.allergies,
      bleeding_disorders: data.bleeding_disorders,
      asthma: data.asthma,
      pregnancy: data.pregnancy,
      smoking: data.smoking,
      previous_dental_surgery: data.previous_dental_surgery,
      notes: data.notes,
    };

    const mutation = isExisting ? updateHistory : createHistory;

    mutation.mutate(payload, {
      onSuccess: () => {
        toast.success(
          t("medicalHistory.saveSuccess", {
            defaultValue: "Medical history saved successfully!",
          }),
        );
      },
      onError: () => {
        toast.error(
          t("medicalHistory.saveError", {
            defaultValue: "Failed to save medical history",
          }),
        );
      },
    });
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="flex flex-col gap-6">
      {/* Conditions */}
      <div className="flex flex-col gap-3">
        <h2 className="text-base font-semibold font-heading text-text-primary">
          {t("medicalHistory.conditions", { defaultValue: "Conditions" })}
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          {CONDITIONS.map(({ key, labelKey }) => (
            <Checkbox
              key={key}
              label={t(labelKey, {
                defaultValue: CONDITION_DEFAULTS[labelKey],
              })}
              {...register(key as keyof FormValues)}
            />
          ))}
        </div>
      </div>

      {/* Notes */}
      <div className="flex flex-col gap-2">
        <label
          htmlFor="medical-notes"
          className="text-sm font-medium text-text-primary font-heading"
        >
          {t("medicalHistory.notes", { defaultValue: "Additional Notes" })}
        </label>
        <textarea
          id="medical-notes"
          {...register("notes")}
          placeholder={t("medicalHistory.notesPlaceholder", {
            defaultValue: "Any additional medical information...",
          })}
          rows={4}
          className="w-full rounded-2xl border border-border-default bg-surface text-text-primary placeholder:text-muted-foreground p-4 text-sm resize-none focus:outline-none focus:ring-2 focus:ring-primary/30 focus:border-primary transition-colors"
        />
      </div>

      {/* Last updated */}
      {updatedAt && (
        <p className="text-xs text-muted-foreground">
          {t("medicalHistory.lastUpdated", { defaultValue: "Last updated" })}:{" "}
          {format(parseISO(updatedAt), "MMM d, yyyy 'at' h:mm a")}
        </p>
      )}

      {/* Save button */}
      <Button
        type="submit"
        fullWidth
        loading={isPending}
        disabled={isExisting && !isDirty}
        leftIcon={<Save size={18} />}
      >
        {isExisting
          ? t("medicalHistory.save", { defaultValue: "Save Changes" })
          : t("medicalHistory.create", { defaultValue: "Create Record" })}
      </Button>
    </form>
  );
}

/* ───── Main Page ───── */

export default function RecordsPage() {
  const { t } = useTranslation();
  const navigate = useNavigate();
  const { data: history, isLoading, error, refetch } = useMedicalHistory();

  const [showForm, setShowForm] = useState(false);

  // Check for 404 (no record exists)
  const is404 =
    error != null &&
    typeof error === "object" &&
    "status" in error &&
    (error as { status: number }).status === 404;

  const hasRecord = history != null && !is404;
  const showEmpty = !isLoading && !hasRecord && (is404 || !error);

  const emptyDefaults: FormValues = {
    diabetes: false,
    heart_disease: false,
    blood_pressure: false,
    allergies: false,
    bleeding_disorders: false,
    asthma: false,
    pregnancy: false,
    smoking: false,
    previous_dental_surgery: false,
    notes: "",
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
          {t("medicalHistory.title", { defaultValue: "Medical Records" })}
        </h1>
      </div>

      {/* Content */}
      {isLoading ? (
        <div className="flex items-center justify-center py-16">
          <LoadingSpinner size={32} />
        </div>
      ) : error && !is404 ? (
        <ErrorDisplay
          message={t("medicalHistory.loadError", {
            defaultValue: "Failed to load medical records",
          })}
          onRetry={() => void refetch()}
        />
      ) : showEmpty && !showForm ? (
        <EmptyState
          icon={<ClipboardList size={28} />}
          title={t("medicalHistory.empty", {
            defaultValue: "No medical records yet",
          })}
          description={t("medicalHistory.emptyDesc", {
            defaultValue:
              "Create your medical record to help doctors provide better care.",
          })}
          actionLabel={t("medicalHistory.createRecord", {
            defaultValue: "Create Record",
          })}
          onAction={() => setShowForm(true)}
        />
      ) : showForm ? (
        <RecordsForm defaultValues={emptyDefaults} isExisting={false} />
      ) : hasRecord ? (
        <RecordsForm
          defaultValues={{
            diabetes: history.diabetes,
            heart_disease: history.heart_disease,
            blood_pressure: history.blood_pressure,
            allergies: history.allergies,
            bleeding_disorders: history.bleeding_disorders,
            asthma: history.asthma,
            pregnancy: history.pregnancy,
            smoking: history.smoking,
            previous_dental_surgery: history.previous_dental_surgery,
            notes: history.notes ?? "",
          }}
          isExisting
          updatedAt={history.updated_at}
        />
      ) : null}
    </div>
  );
}

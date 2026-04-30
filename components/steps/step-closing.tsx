"use client";

import { useForm, useWatch } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Send } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Select } from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";
import { closingSchema, type ClosingForm } from "@/lib/validation";
import { Field } from "./step-personal";
import { ArrowLeft } from "lucide-react";

interface StepClosingProps {
  defaultValues: Partial<ClosingForm>;
  onSubmit: (values: ClosingForm) => void;
  onBack: () => void;
  busy: boolean;
}

export function StepClosing({
  defaultValues,
  onSubmit,
  onBack,
  busy,
}: StepClosingProps) {
  const {
    register,
    handleSubmit,
    control,
    formState: { errors },
  } = useForm<ClosingForm>({
    resolver: zodResolver(closingSchema),
    defaultValues: {
      motivation: defaultValues.motivation ?? "",
      availability: defaultValues.availability ?? undefined,
      expected_rate: defaultValues.expected_rate ?? "",
      source: defaultValues.source ?? undefined,
    },
  });

  const motivationValue = useWatch({ control, name: "motivation" });
  const motivationLen = motivationValue?.length ?? 0;

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
      <header className="space-y-1">
        <h2 className="text-2xl font-semibold text-slate-50">
          Para cerrar
        </h2>
        <p className="text-sm text-slate-400">
          Última info y enviamos tu aplicación.
        </p>
      </header>

      <Field
        label="¿Por qué te interesa sumarte a UGC Studio?"
        required
        error={errors.motivation?.message}
      >
        <Textarea
          rows={5}
          placeholder="Lo que te llama del producto, del equipo, del problema..."
          invalid={!!errors.motivation}
          {...register("motivation")}
        />
        <div className="text-xs text-slate-500 text-right">
          {motivationLen} caracteres · mínimo 50
        </div>
      </Field>

      <div className="grid gap-5 sm:grid-cols-2">
        <Field label="Disponibilidad" required error={errors.availability?.message}>
          <Select
            invalid={!!errors.availability}
            defaultValue=""
            {...register("availability")}
          >
            <option value="" disabled>
              Elegí una opción
            </option>
            <option value="full_time">Full-time</option>
            <option value="part_time">Part-time</option>
            <option value="freelance">Freelance / por proyecto</option>
            <option value="contract">Contrato fijo</option>
          </Select>
        </Field>

        <Field
          label="Pretensión / rate"
          hint="Opcional · USD/mes o por proyecto"
          error={errors.expected_rate?.message}
        >
          <Input
            placeholder="USD por mes o por proyecto"
            {...register("expected_rate")}
          />
        </Field>

        <Field label="¿Cómo nos conociste?" required fullWidth error={errors.source?.message}>
          <Select
            invalid={!!errors.source}
            defaultValue=""
            {...register("source")}
          >
            <option value="" disabled>
              Elegí una opción
            </option>
            <option value="linkedin">LinkedIn</option>
            <option value="twitter">Twitter / X</option>
            <option value="instagram">Instagram</option>
            <option value="whatsapp">WhatsApp</option>
            <option value="ad">Anuncio</option>
            <option value="referral">Referido</option>
            <option value="other">Otro</option>
          </Select>
        </Field>
      </div>

      <div className="flex items-center justify-between pt-2">
        <Button type="button" variant="ghost" onClick={onBack} disabled={busy}>
          <ArrowLeft size={16} />
          Volver
        </Button>
        <Button type="submit" size="lg" disabled={busy}>
          {busy ? "Enviando..." : "Enviar aplicación"}
          {!busy && <Send size={16} />}
        </Button>
      </div>
    </form>
  );
}

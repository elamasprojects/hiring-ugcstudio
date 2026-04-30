"use client";

import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { ArrowRight, ArrowLeft } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { personalSchema, type PersonalForm } from "@/lib/validation";

interface StepPersonalProps {
  defaultValues: Partial<PersonalForm>;
  onNext: (values: PersonalForm) => void;
  onBack: () => void;
}

export function StepPersonal({ defaultValues, onNext, onBack }: StepPersonalProps) {
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<PersonalForm>({
    resolver: zodResolver(personalSchema),
    defaultValues: {
      full_name: defaultValues.full_name ?? "",
      email: defaultValues.email ?? "",
      phone: defaultValues.phone ?? "",
      country: defaultValues.country ?? "",
      current_position: defaultValues.current_position ?? "",
    },
  });

  return (
    <form onSubmit={handleSubmit(onNext)} className="space-y-6">
      <header className="space-y-1">
        <h2 className="text-2xl font-semibold text-slate-50">Sobre vos</h2>
        <p className="text-sm text-slate-400">Datos básicos para contactarte.</p>
      </header>

      <div className="grid gap-5 sm:grid-cols-2">
        <Field label="Nombre completo" required error={errors.full_name?.message}>
          <Input
            placeholder="Juana Pérez"
            invalid={!!errors.full_name}
            {...register("full_name")}
          />
        </Field>
        <Field label="Email" required error={errors.email?.message}>
          <Input
            type="email"
            placeholder="vos@dominio.com"
            invalid={!!errors.email}
            {...register("email")}
          />
        </Field>
        <Field label="Teléfono / WhatsApp" required error={errors.phone?.message}>
          <Input
            placeholder="+54 11 ..."
            invalid={!!errors.phone}
            {...register("phone")}
          />
        </Field>
        <Field label="País" required error={errors.country?.message}>
          <Input
            placeholder="Argentina"
            invalid={!!errors.country}
            {...register("country")}
          />
        </Field>
        <Field
          label="Posición actual"
          hint="Opcional · ej. Sr Frontend en X"
          error={errors.current_position?.message}
          fullWidth
        >
          <Input placeholder="Sr Frontend en Acme" {...register("current_position")} />
        </Field>
      </div>

      <Honeypot />

      <Footer onBack={onBack} />
    </form>
  );
}

export function Field({
  label,
  required,
  hint,
  error,
  children,
  fullWidth,
}: {
  label: string;
  required?: boolean;
  hint?: string;
  error?: string;
  children: React.ReactNode;
  fullWidth?: boolean;
}) {
  return (
    <label className={`block space-y-1.5 ${fullWidth ? "sm:col-span-2" : ""}`}>
      <span className="flex items-center gap-2 text-sm text-slate-200">
        {label}
        {required && <span className="text-brand-400">*</span>}
        {hint && <span className="text-xs text-slate-500">{hint}</span>}
      </span>
      {children}
      {error && <span className="block text-xs text-red-400">{error}</span>}
    </label>
  );
}

export function Honeypot() {
  return (
    <input
      type="text"
      name="website"
      tabIndex={-1}
      autoComplete="off"
      aria-hidden
      style={{
        position: "absolute",
        left: "-9999px",
        width: "1px",
        height: "1px",
        opacity: 0,
      }}
    />
  );
}

export function Footer({
  onBack,
  nextLabel = "Siguiente",
  busy,
  disableNext,
}: {
  onBack?: () => void;
  nextLabel?: string;
  busy?: boolean;
  disableNext?: boolean;
}) {
  return (
    <div className="flex items-center justify-between pt-2">
      {onBack ? (
        <Button type="button" variant="ghost" onClick={onBack}>
          <ArrowLeft size={16} />
          Volver
        </Button>
      ) : (
        <span />
      )}
      <Button type="submit" disabled={busy || disableNext}>
        {busy ? "Procesando..." : nextLabel}
        {!busy && <ArrowRight size={16} />}
      </Button>
    </div>
  );
}

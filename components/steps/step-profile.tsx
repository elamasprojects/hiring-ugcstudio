"use client";

import { Controller, useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Input } from "@/components/ui/input";
import { Select } from "@/components/ui/select";
import { TagPicker } from "@/components/ui/tag-picker";
import { profileSchema, type ProfileForm } from "@/lib/validation";
import { Field, Footer } from "./step-personal";

const TECH_SUGGESTIONS = [
  "React",
  "TypeScript",
  "Next.js",
  "Vite",
  "Node.js",
  "Deno",
  "PostgreSQL",
  "Supabase",
  "Tailwind CSS",
  "React Query",
  "Zod",
  "shadcn/ui",
  "Framer Motion",
  "Vitest",
  "Stripe",
];

interface StepProfileProps {
  defaultValues: Partial<ProfileForm>;
  onNext: (values: ProfileForm) => void;
  onBack: () => void;
}

export function StepProfile({ defaultValues, onNext, onBack }: StepProfileProps) {
  const {
    register,
    control,
    handleSubmit,
    formState: { errors },
  } = useForm<ProfileForm>({
    resolver: zodResolver(profileSchema),
    defaultValues: {
      linkedin_url: defaultValues.linkedin_url ?? "",
      github_url: defaultValues.github_url ?? "",
      portfolio_url: defaultValues.portfolio_url ?? "",
      primary_role: defaultValues.primary_role ?? undefined,
      years_experience: defaultValues.years_experience ?? 0,
      tech_stack: defaultValues.tech_stack ?? [],
    },
  });

  return (
    <form onSubmit={handleSubmit(onNext)} className="space-y-6">
      <header className="space-y-1">
        <h2 className="text-2xl font-semibold text-slate-50">Tu perfil</h2>
        <p className="text-sm text-slate-400">
          Tus links y stack. Esto nos ayuda a entender tu background antes de
          la entrevista.
        </p>
      </header>

      <div className="grid gap-5 sm:grid-cols-2">
        <Field label="LinkedIn" required fullWidth error={errors.linkedin_url?.message}>
          <Input
            type="url"
            placeholder="https://linkedin.com/in/..."
            invalid={!!errors.linkedin_url}
            {...register("linkedin_url")}
          />
        </Field>
        <Field label="GitHub" hint="Opcional" error={errors.github_url?.message}>
          <Input
            type="url"
            placeholder="https://github.com/..."
            invalid={!!errors.github_url}
            {...register("github_url")}
          />
        </Field>
        <Field label="Portfolio / sitio personal" hint="Opcional" error={errors.portfolio_url?.message}>
          <Input
            type="url"
            placeholder="https://..."
            invalid={!!errors.portfolio_url}
            {...register("portfolio_url")}
          />
        </Field>
        <Field label="Rol principal" required error={errors.primary_role?.message}>
          <Select invalid={!!errors.primary_role} defaultValue="" {...register("primary_role")}>
            <option value="" disabled>
              Elegí una opción
            </option>
            <option value="full_stack">Full-stack</option>
            <option value="frontend">Frontend</option>
            <option value="backend">Backend</option>
            <option value="other">Otro</option>
          </Select>
        </Field>
        <Field label="Años de experiencia" required error={errors.years_experience?.message}>
          <Input
            type="number"
            min={0}
            max={40}
            invalid={!!errors.years_experience}
            {...register("years_experience", { valueAsNumber: true })}
          />
        </Field>
        <Field
          label="Stack que usás"
          hint="Mínimo 1 · escribí y Enter para agregar"
          required
          fullWidth
          error={errors.tech_stack?.message}
        >
          <Controller
            name="tech_stack"
            control={control}
            render={({ field }) => (
              <TagPicker
                value={field.value}
                onChange={field.onChange}
                suggestions={TECH_SUGGESTIONS}
                invalid={!!errors.tech_stack}
                placeholder="React, TypeScript, ..."
              />
            )}
          />
        </Field>
      </div>

      <Footer onBack={onBack} />
    </form>
  );
}

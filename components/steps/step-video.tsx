"use client";

import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Video } from "lucide-react";
import { Input } from "@/components/ui/input";
import { videoSchema, type VideoForm } from "@/lib/validation";
import { Field, Footer } from "./step-personal";

interface StepVideoProps {
  defaultValues: Partial<VideoForm>;
  onNext: (values: VideoForm) => void;
  onBack: () => void;
}

export function StepVideo({ defaultValues, onNext, onBack }: StepVideoProps) {
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<VideoForm>({
    resolver: zodResolver(videoSchema),
    defaultValues: {
      presentation_video_url: defaultValues.presentation_video_url ?? "",
    },
  });

  return (
    <form onSubmit={handleSubmit(onNext)} className="space-y-6">
      <header className="space-y-1">
        <h2 className="text-2xl font-semibold text-slate-50">
          Video de presentación
        </h2>
        <p className="text-sm text-slate-400">
          Grabate <strong className="text-slate-200">1 a 2 minutos</strong>{" "}
          presentándote y subilo a YouTube, TikTok, Loom, Vimeo, Drive o Tella.
          Pegá el link público acá abajo.
        </p>
      </header>

      <div className="rounded-xl border border-white/10 bg-white/5 p-5 space-y-3">
        <div className="flex items-center gap-2 text-brand-400">
          <Video size={18} />
          <span className="text-sm font-medium">¿Qué incluir?</span>
        </div>
        <ul className="text-sm text-slate-300 space-y-1.5 list-disc list-inside marker:text-slate-500">
          <li>Quién sos y qué hacés hoy.</li>
          <li>Algún proyecto o feature que te enorgullezca y por qué.</li>
          <li>Por qué te interesa sumarte a UGC Studio puntualmente.</li>
        </ul>
        <p className="text-xs text-slate-500">
          Asegurate que el link sea accesible sin login (público o &ldquo;cualquiera con el link&rdquo;).
        </p>
      </div>

      <Field
        label="Link del video"
        required
        error={errors.presentation_video_url?.message}
      >
        <Input
          type="url"
          placeholder="https://youtube.com/watch?v=... o https://www.tiktok.com/@..."
          invalid={!!errors.presentation_video_url}
          {...register("presentation_video_url")}
        />
      </Field>

      <Footer onBack={onBack} />
    </form>
  );
}

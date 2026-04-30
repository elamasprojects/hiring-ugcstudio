"use client";

import { useEffect } from "react";
import confetti from "canvas-confetti";
import { CalendarCheck, CheckCircle2, ExternalLink } from "lucide-react";
import { Button } from "@/components/ui/button";

interface SuccessScreenProps {
  passed: boolean;
}

const CALENDAR_URL =
  process.env.NEXT_PUBLIC_CALENDAR_BOOKING_URL ??
  "https://calendar.app.google/b7QGeMtZXjPUuvCH6";

export function SuccessScreen({ passed }: SuccessScreenProps) {
  useEffect(() => {
    if (!passed) return;
    const duration = 1500;
    const end = Date.now() + duration;
    const colors = ["#8a2be2", "#a78bfa", "#c4b5fd", "#ffffff"];
    (function frame() {
      confetti({
        particleCount: 4,
        angle: 60,
        spread: 55,
        origin: { x: 0 },
        colors,
      });
      confetti({
        particleCount: 4,
        angle: 120,
        spread: 55,
        origin: { x: 1 },
        colors,
      });
      if (Date.now() < end) requestAnimationFrame(frame);
    })();
  }, [passed]);

  if (passed) {
    return (
      <div className="space-y-8 text-center">
        <div className="flex justify-center">
          <div className="relative">
            <div className="absolute inset-0 rounded-full bg-brand-500/20 blur-2xl" />
            <div className="relative flex h-20 w-20 items-center justify-center rounded-full bg-brand-500/15 border border-brand-500/40">
              <CheckCircle2 className="text-brand-400" size={42} />
            </div>
          </div>
        </div>

        <div className="space-y-3 max-w-xl mx-auto">
          <h2 className="text-3xl font-semibold text-slate-50">
            ¡Pasaste el filtro técnico!
          </h2>
          <p className="text-slate-300">
            Tu aplicación está guardada y la vamos a revisar en detalle.
            Mientras tanto, agendá una llamada cuando te quede cómodo
            — así arrancamos a charlar.
          </p>
        </div>

        <a
          href={CALENDAR_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-block"
        >
          <Button size="lg">
            <CalendarCheck size={18} />
            Agendar entrevista
            <ExternalLink size={14} className="opacity-70" />
          </Button>
        </a>

        <p className="text-xs text-slate-500">
          Si el link no abre, copialo:{" "}
          <span className="break-all text-slate-400">{CALENDAR_URL}</span>
        </p>
      </div>
    );
  }

  return (
    <div className="space-y-6 text-center">
      <div className="flex justify-center">
        <div className="flex h-20 w-20 items-center justify-center rounded-full bg-white/5 border border-white/10">
          <CheckCircle2 className="text-slate-300" size={42} />
        </div>
      </div>
      <div className="space-y-3 max-w-xl mx-auto">
        <h2 className="text-3xl font-semibold text-slate-50">
          ¡Recibimos tu aplicación!
        </h2>
        <p className="text-slate-300">
          Gracias por tomarte el tiempo. La vamos a revisar y, si avanzamos,
          te escribimos al email que dejaste para coordinar los próximos pasos.
        </p>
      </div>
    </div>
  );
}

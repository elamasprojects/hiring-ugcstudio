"use client";

import { ArrowRight } from "lucide-react";
import Image from "next/image";
import { Button } from "@/components/ui/button";
import { TellaEmbed } from "@/components/ui/tella-embed";

interface StepHeroProps {
  onStart: () => void;
}

const TELLA_VIDEO_ID = "vid_cmokxm1yr000004l10u2j7zjd";

export function StepHero({ onStart }: StepHeroProps) {
  return (
    <div className="space-y-10">
      <div className="flex items-center justify-center sm:justify-start">
        <Image
          src="https://tryugcstudio.com/logo.png"
          alt="UGC Studio"
          width={170}
          height={40}
          priority
          unoptimized
          className="h-8 w-auto sm:h-9"
        />
      </div>

      <div className="space-y-5">
        <span className="inline-block rounded-full bg-brand-500/15 px-3 py-1 text-xs font-semibold uppercase tracking-wider text-brand-400 border border-brand-500/30">
          Hiring · Full-stack developer
        </span>
        <h1 className="text-3xl sm:text-4xl font-bold tracking-tight text-white">
          Sumate al equipo de UGC Studio
        </h1>
        <p className="text-slate-400 max-w-2xl leading-relaxed">
          Estamos buscando un dev full-stack para sumarse a mantener y hacer
          crecer nuestra plataforma de producción de UGC. Este formulario
          tiene 4 partes:
        </p>
        <ul className="text-slate-300 space-y-2 text-sm">
          <li className="flex gap-2">
            <span className="text-brand-400 font-semibold">1.</span>
            Contanos quién sos y dejanos tu CV.
          </li>
          <li className="flex gap-2">
            <span className="text-brand-400 font-semibold">2.</span>
            Quiz técnico corto sobre nuestro stack.
          </li>
          <li className="flex gap-2">
            <span className="text-brand-400 font-semibold">3.</span>
            Dos problemas reales de nuestra app — contanos cómo los abordarías.
          </li>
          <li className="flex gap-2">
            <span className="text-brand-400 font-semibold">4.</span>
            Video de 1-2 minutos presentándote.
          </li>
        </ul>
        <p className="text-slate-400 text-sm pt-2">
          Si pasás el filtro técnico, vas a ver el link para agendar la
          entrevista al final. Tarda{" "}
          <strong className="text-slate-200">~15-20 min</strong>.
        </p>
      </div>

      <div>
        <p className="text-xs uppercase tracking-wide text-slate-500 mb-3">
          Mirá el video para entender de qué se trata el producto
        </p>
        <TellaEmbed videoId={TELLA_VIDEO_ID} />
      </div>

      <div className="pt-2">
        <Button size="lg" onClick={onStart}>
          Empezar
          <ArrowRight size={18} />
        </Button>
      </div>
    </div>
  );
}

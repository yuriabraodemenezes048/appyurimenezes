"use client";

import { motion, useReducedMotion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";

const WHATSAPP =
  "https://wa.me/5548999999999?text=Ol%C3%A1%2C%20gostaria%20de%20solicitar%20um%20or%C3%A7amento.";

export function Hero() {
  const reduce = useReducedMotion();

  const container = {
    hidden: {},
    visible: {
      transition: { staggerChildren: 0.12, delayChildren: 0.1 },
    },
  };

  const item = {
    hidden: { opacity: 0, y: reduce ? 0 : 24 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.8, ease: [0.22, 1, 0.36, 1] },
    },
  };

  return (
    <section id="inicio" className="relative overflow-hidden pt-32 md:pt-40">
      <div className="grid-fade pointer-events-none absolute inset-0 h-[600px]" aria-hidden />
      <div className="brand-glow pointer-events-none absolute inset-0 h-[600px]" aria-hidden />

      <div className="relative mx-auto grid max-w-content grid-cols-1 items-center gap-16 px-6 pb-24 lg:grid-cols-[1.05fr_0.95fr] lg:pb-32">
        <motion.div variants={container} initial="hidden" animate="visible">
          <motion.div variants={item}>
            <span className="inline-flex items-center gap-2 rounded-full border border-line bg-surface/60 px-4 py-1.5 text-xs font-medium text-muted">
              <span className="h-1.5 w-1.5 rounded-full bg-brand-hover" aria-hidden />
              Você foca no seu negócio. Nós cuidamos da tecnologia.
            </span>
          </motion.div>

          <motion.h1
            variants={item}
            className="mt-6 font-display text-[2.75rem] font-semibold leading-[1.05] tracking-tight text-white sm:text-6xl lg:text-[4.25rem]"
          >
            Tecnologia que resolve problemas e impulsiona empresas.
          </motion.h1>

          <motion.p
            variants={item}
            className="mt-6 max-w-xl text-lg leading-relaxed text-muted"
          >
            Desenvolvemos sites, sistemas, CRMs e automações personalizados para
            tornar sua empresa mais eficiente, profissional e preparada para
            crescer.
          </motion.p>

          <motion.div variants={item} className="mt-10 flex flex-wrap items-center gap-4">
            <a
              href={WHATSAPP}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-xl bg-brand px-6 py-3.5 text-sm font-medium text-white transition-colors duration-300 hover:bg-brand-hover"
            >
              Solicitar orçamento
              <ArrowUpRight size={18} />
            </a>
            <a
              href="#projetos"
              className="inline-flex items-center gap-2 rounded-xl border border-line bg-surface/40 px-6 py-3.5 text-sm font-medium text-white transition-colors duration-300 hover:border-muted/60"
            >
              Ver projetos
            </a>
          </motion.div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: reduce ? 0 : 32, scale: reduce ? 1 : 0.98 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ duration: 1, delay: 0.3, ease: [0.22, 1, 0.36, 1] }}
        >
          <DashboardIllustration />
        </motion.div>
      </div>
    </section>
  );
}

function DashboardIllustration() {
  return (
    <div className="relative">
      <div className="absolute -inset-4 rounded-[28px] bg-brand/10 blur-2xl" aria-hidden />
      <div className="relative overflow-hidden rounded-[20px] border border-line bg-ink-soft shadow-2xl shadow-black/40">
        {/* Window bar */}
        <div className="flex items-center gap-2 border-b border-line/80 px-4 py-3">
          <span className="h-2.5 w-2.5 rounded-full bg-line" />
          <span className="h-2.5 w-2.5 rounded-full bg-line" />
          <span className="h-2.5 w-2.5 rounded-full bg-line" />
          <span className="ml-3 text-xs text-muted">painel.menezesstudio</span>
        </div>

        <div className="grid grid-cols-[80px_1fr] gap-0">
          {/* Sidebar */}
          <div className="flex flex-col gap-4 border-r border-line/80 p-4">
            <span className="h-6 w-6 rounded-md bg-brand/70" />
            {[0, 1, 2, 3].map((i) => (
              <span
                key={i}
                className={`h-2 rounded-full ${i === 0 ? "bg-brand-hover/70" : "bg-line"}`}
              />
            ))}
          </div>

          {/* Content */}
          <div className="space-y-4 p-5">
            <div className="grid grid-cols-3 gap-3">
              {[
                { label: "Receita", value: "R$ 128k" },
                { label: "Clientes", value: "342" },
                { label: "Conversão", value: "18,4%" },
              ].map((card) => (
                <div
                  key={card.label}
                  className="rounded-xl border border-line/80 bg-surface/40 p-3"
                >
                  <p className="text-[10px] text-muted">{card.label}</p>
                  <p className="mt-1 font-display text-sm font-semibold text-white">
                    {card.value}
                  </p>
                </div>
              ))}
            </div>

            {/* Chart */}
            <div className="rounded-xl border border-line/80 bg-surface/30 p-4">
              <svg viewBox="0 0 320 120" className="h-28 w-full" role="img" aria-label="Gráfico de crescimento">
                <defs>
                  <linearGradient id="fill" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#22C55E" stopOpacity="0.35" />
                    <stop offset="100%" stopColor="#22C55E" stopOpacity="0" />
                  </linearGradient>
                </defs>
                <path
                  d="M0,95 C40,88 60,70 90,64 C120,58 140,66 170,50 C200,34 230,40 260,26 C285,15 305,18 320,10"
                  fill="none"
                  stroke="#22C55E"
                  strokeWidth="2.5"
                  strokeLinecap="round"
                />
                <path
                  d="M0,95 C40,88 60,70 90,64 C120,58 140,66 170,50 C200,34 230,40 260,26 C285,15 305,18 320,10 L320,120 L0,120 Z"
                  fill="url(#fill)"
                />
              </svg>
            </div>

            {/* Rows */}
            <div className="space-y-2">
              {[70, 45, 88].map((w, i) => (
                <div key={i} className="flex items-center gap-3">
                  <span className="h-6 w-6 rounded-md bg-line" />
                  <span className="h-2 rounded-full bg-line" style={{ width: `${w}%` }} />
                  <span className="ml-auto h-2 w-8 rounded-full bg-brand/50" />
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

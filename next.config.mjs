"use client";

import { useState } from "react";
import { motion, AnimatePresence, useReducedMotion } from "framer-motion";
import { Plus } from "lucide-react";
import { Reveal } from "./Reveal";
import { Eyebrow } from "./Eyebrow";

const faqs = [
  {
    q: "Quanto tempo leva para desenvolver um projeto?",
    a: "Depende do escopo. Uma landing page pode levar poucos dias, enquanto um sistema completo leva algumas semanas. Definimos o prazo exato na etapa de planejamento.",
  },
  {
    q: "Vocês trabalham com projetos sob medida?",
    a: "Sim. Todo projeto é construído do zero conforme a necessidade real do seu negócio. Não usamos templates prontos.",
  },
  {
    q: "Oferecem suporte após a entrega?",
    a: "Sim. Acompanhamos, otimizamos e evoluímos a solução continuamente para garantir que ela cresça junto com sua empresa.",
  },
  {
    q: "Como funciona o orçamento?",
    a: "Você entra em contato, entendemos sua necessidade em uma conversa inicial e enviamos uma proposta clara, sem compromisso.",
  },
];

export function FAQ() {
  const [open, setOpen] = useState<number | null>(0);
  const reduce = useReducedMotion();

  return (
    <section className="border-t border-line/60 py-24 md:py-32">
      <div className="mx-auto max-w-3xl px-6">
        <Reveal>
          <div className="text-center">
            <div className="flex justify-center">
              <Eyebrow>FAQ</Eyebrow>
            </div>
            <h2 className="mt-5 font-display text-3xl font-semibold leading-tight tracking-tight text-white sm:text-4xl">
              Perguntas frequentes
            </h2>
          </div>
        </Reveal>

        <div className="mt-12 divide-y divide-line rounded-card border border-line bg-surface/30">
          {faqs.map((faq, i) => {
            const isOpen = open === i;
            return (
              <div key={faq.q}>
                <button
                  type="button"
                  onClick={() => setOpen(isOpen ? null : i)}
                  className="flex w-full items-center justify-between gap-4 px-6 py-5 text-left"
                  aria-expanded={isOpen}
                >
                  <span className="font-display text-base font-medium text-white">
                    {faq.q}
                  </span>
                  <Plus
                    size={18}
                    className={`shrink-0 text-brand-hover transition-transform duration-300 ${
                      isOpen ? "rotate-45" : ""
                    }`}
                  />
                </button>
                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: reduce ? 0 : 0.35, ease: [0.22, 1, 0.36, 1] }}
                      className="overflow-hidden"
                    >
                      <p className="px-6 pb-5 text-sm leading-relaxed text-muted">
                        {faq.a}
                      </p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

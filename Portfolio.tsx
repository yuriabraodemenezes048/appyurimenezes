import { ArrowUpRight } from "lucide-react";
import { Reveal } from "./Reveal";

const WHATSAPP =
  "https://wa.me/5548999999999?text=Ol%C3%A1%2C%20quero%20transformar%20a%20tecnologia%20da%20minha%20empresa.";

export function CTA() {
  return (
    <section id="contato" className="border-t border-line/60 py-24 md:py-32">
      <div className="mx-auto max-w-content px-6">
        <Reveal>
          <div className="relative overflow-hidden rounded-[24px] border border-line bg-ink-soft px-6 py-20 text-center md:py-28">
            <div className="brand-glow pointer-events-none absolute inset-0" aria-hidden />
            <div className="grid-fade pointer-events-none absolute inset-0 opacity-50" aria-hidden />
            <div className="relative">
              <h2 className="mx-auto max-w-3xl font-display text-4xl font-semibold leading-[1.1] tracking-tight text-white sm:text-5xl">
                Vamos transformar a tecnologia da sua empresa?
              </h2>
              <p className="mx-auto mt-6 max-w-xl text-lg text-muted">
                Conte o que você precisa. Respondemos rápido e com uma proposta
                clara, sem compromisso.
              </p>
              <div className="mt-10 flex justify-center">
                <a
                  href={WHATSAPP}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-xl bg-brand px-7 py-4 text-sm font-medium text-white transition-colors duration-300 hover:bg-brand-hover"
                >
                  Falar no WhatsApp
                  <ArrowUpRight size={18} />
                </a>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

import {
  Code2,
  Gauge,
  Search,
  Smartphone,
  TrendingUp,
  ShieldCheck,
  Headphones,
  Palette,
} from "lucide-react";
import { Reveal } from "./Reveal";
import { Eyebrow } from "./Eyebrow";

const items = [
  { icon: Code2, title: "Código limpo", desc: "Arquitetura organizada e manutenível." },
  { icon: Gauge, title: "Alta performance", desc: "Carregamento rápido em qualquer dispositivo." },
  { icon: Search, title: "SEO", desc: "Estrutura otimizada para ser encontrada." },
  { icon: Smartphone, title: "Responsividade", desc: "Impecável em desktop, tablet e mobile." },
  { icon: TrendingUp, title: "Escalabilidade", desc: "Preparado para crescer com você." },
  { icon: ShieldCheck, title: "Segurança", desc: "Boas práticas e proteção de dados." },
  { icon: Headphones, title: "Suporte", desc: "Acompanhamento próximo e contínuo." },
  { icon: Palette, title: "Design premium", desc: "Interface que transmite confiança." },
];

export function Differentiators() {
  return (
    <section className="border-t border-line/60 py-24 md:py-32">
      <div className="mx-auto max-w-content px-6">
        <Reveal>
          <Eyebrow>Diferenciais</Eyebrow>
          <h2 className="mt-5 max-w-2xl font-display text-3xl font-semibold leading-tight tracking-tight text-white sm:text-4xl">
            Qualidade em cada camada do projeto.
          </h2>
        </Reveal>

        <div className="mt-14 grid grid-cols-1 gap-x-10 gap-y-8 sm:grid-cols-2 lg:grid-cols-4">
          {items.map((item, i) => (
            <Reveal key={item.title} delay={(i % 4) * 0.06}>
              <div className="flex gap-4">
                <div className="mt-0.5 inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-line bg-surface/40 text-brand-hover">
                  <item.icon size={18} strokeWidth={1.75} />
                </div>
                <div>
                  <h3 className="font-display text-base font-semibold text-white">
                    {item.title}
                  </h3>
                  <p className="mt-1 text-sm leading-relaxed text-muted">
                    {item.desc}
                  </p>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

import { ArrowUpRight } from "lucide-react";
import { Reveal } from "./Reveal";
import { Eyebrow } from "./Eyebrow";

const projects = [
  {
    title: "Sistema de Gestão",
    category: "Sistema Web",
    desc: "Plataforma completa de gestão financeira, clientes e agendamentos para negócios locais.",
    tags: ["Next.js", "Supabase", "TypeScript"],
    accent: "from-brand/30 to-transparent",
  },
  {
    title: "Painel de Métricas",
    category: "Dashboard",
    desc: "Dashboard em tempo real com indicadores de vendas, conversão e desempenho.",
    tags: ["React", "Charts", "API"],
    accent: "from-emerald-500/20 to-transparent",
  },
  {
    title: "CRM Personalizado",
    category: "CRM",
    desc: "Gestão de leads e clientes com automações de follow-up e integração de WhatsApp.",
    tags: ["CRM", "Automação", "Integração"],
    accent: "from-brand/25 to-transparent",
  },
  {
    title: "Landing de Alta Conversão",
    category: "Landing Page",
    desc: "Página focada em captação, otimizada para velocidade e resultados de campanha.",
    tags: ["Next.js", "SEO", "Performance"],
    accent: "from-emerald-500/20 to-transparent",
  },
];

export function Portfolio() {
  return (
    <section id="projetos" className="border-t border-line/60 py-24 md:py-32">
      <div className="mx-auto max-w-content px-6">
        <Reveal>
          <Eyebrow>Projetos</Eyebrow>
          <h2 className="mt-5 max-w-2xl font-display text-3xl font-semibold leading-tight tracking-tight text-white sm:text-4xl">
            Soluções construídas para gerar resultado real.
          </h2>
        </Reveal>

        <div className="mt-14 grid grid-cols-1 gap-6 md:grid-cols-2">
          {projects.map((project, i) => (
            <Reveal key={project.title} delay={(i % 2) * 0.1}>
              <article className="group overflow-hidden rounded-card border border-line bg-surface/40 transition-all duration-300 hover:border-brand-hover/40">
                <div
                  className={`relative flex h-48 items-center justify-center overflow-hidden border-b border-line bg-gradient-to-br ${project.accent}`}
                >
                  <div className="grid-fade absolute inset-0 opacity-40" aria-hidden />
                  <span className="relative font-display text-2xl font-semibold text-white/90">
                    {project.title}
                  </span>
                </div>
                <div className="p-6">
                  <p className="text-xs font-medium uppercase tracking-wide text-brand-hover">
                    {project.category}
                  </p>
                  <p className="mt-3 text-sm leading-relaxed text-muted">
                    {project.desc}
                  </p>
                  <div className="mt-5 flex flex-wrap items-center gap-2">
                    {project.tags.map((tag) => (
                      <span
                        key={tag}
                        className="rounded-lg border border-line bg-ink px-3 py-1 text-xs text-muted"
                      >
                        {tag}
                      </span>
                    ))}
                    <span className="ml-auto inline-flex h-8 w-8 items-center justify-center rounded-lg border border-line text-muted transition-colors duration-300 group-hover:border-brand-hover/40 group-hover:text-brand-hover">
                      <ArrowUpRight size={16} />
                    </span>
                  </div>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

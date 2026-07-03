import {
  Globe,
  MousePointerClick,
  Server,
  Users,
  Workflow,
  Sparkles,
  LayoutDashboard,
  Plug,
} from "lucide-react";
import { Reveal } from "./Reveal";
import { Eyebrow } from "./Eyebrow";

const services = [
  { icon: Globe, title: "Sites", desc: "Sites institucionais que transmitem autoridade e convertem visitantes em clientes." },
  { icon: MousePointerClick, title: "Landing Pages", desc: "Páginas de alta conversão, rápidas e focadas em um único objetivo claro." },
  { icon: Server, title: "Sistemas", desc: "Sistemas web robustos, sob medida para o processo real da sua operação." },
  { icon: Users, title: "CRM", desc: "Gestão de clientes centralizada, com dados organizados e follow-up automático." },
  { icon: Workflow, title: "Automações", desc: "Tarefas repetitivas eliminadas para sua equipe focar no que importa." },
  { icon: Sparkles, title: "IA", desc: "Inteligência artificial aplicada a atendimento, análise e produtividade." },
  { icon: LayoutDashboard, title: "Dashboards", desc: "Painéis claros que transformam dados em decisões rápidas e seguras." },
  { icon: Plug, title: "Integrações", desc: "Conexão entre ferramentas e APIs para um fluxo de trabalho sem fricção." },
];

export function Services() {
  return (
    <section id="servicos" className="border-t border-line/60 py-24 md:py-32">
      <div className="mx-auto max-w-content px-6">
        <Reveal>
          <Eyebrow>Serviços</Eyebrow>
          <h2 className="mt-5 max-w-2xl font-display text-3xl font-semibold leading-tight tracking-tight text-white sm:text-4xl">
            Tudo o que sua empresa precisa para operar em outro nível.
          </h2>
        </Reveal>

        <div className="mt-14 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {services.map((service, i) => (
            <Reveal key={service.title} delay={(i % 4) * 0.08}>
              <article className="group h-full rounded-card border border-line bg-surface/40 p-6 transition-all duration-300 hover:-translate-y-1 hover:border-brand-hover/40 hover:bg-surface/70">
                <div className="mb-5 inline-flex h-11 w-11 items-center justify-center rounded-xl border border-line bg-ink text-brand-hover transition-colors duration-300 group-hover:border-brand-hover/40">
                  <service.icon size={20} strokeWidth={1.75} />
                </div>
                <h3 className="font-display text-lg font-semibold text-white">
                  {service.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-muted">
                  {service.desc}
                </p>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

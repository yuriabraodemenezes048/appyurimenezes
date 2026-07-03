import { Reveal } from "./Reveal";
import { Eyebrow } from "./Eyebrow";

const steps = [
  { n: "01", title: "Descobrir", desc: "Entendemos seu negócio, objetivos e onde a tecnologia pode gerar mais valor." },
  { n: "02", title: "Planejar", desc: "Definimos escopo, arquitetura e design antes de escrever a primeira linha." },
  { n: "03", title: "Desenvolver", desc: "Construímos com código limpo, performance e atenção a cada detalhe." },
  { n: "04", title: "Publicar", desc: "Entregamos, testamos e colocamos sua solução no ar com segurança." },
  { n: "05", title: "Evoluir", desc: "Acompanhamos, otimizamos e escalamos conforme sua empresa cresce." },
];

export function Process() {
  return (
    <section id="processo" className="border-t border-line/60 py-24 md:py-32">
      <div className="mx-auto max-w-content px-6">
        <Reveal>
          <Eyebrow>Processo</Eyebrow>
          <h2 className="mt-5 max-w-2xl font-display text-3xl font-semibold leading-tight tracking-tight text-white sm:text-4xl">
            Um método claro, do primeiro contato ao crescimento contínuo.
          </h2>
        </Reveal>

        <ol className="mt-16 grid grid-cols-1 gap-px overflow-hidden rounded-card border border-line bg-line md:grid-cols-5">
          {steps.map((step, i) => (
            <li key={step.n} className="h-full bg-ink-soft">
              <Reveal delay={i * 0.08} className="h-full">
                <div className="h-full p-6">
                  <span className="font-display text-sm font-semibold text-brand-hover">
                    {step.n}
                  </span>
                  <h3 className="mt-3 font-display text-lg font-semibold text-white">
                    {step.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted">
                    {step.desc}
                  </p>
                </div>
              </Reveal>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

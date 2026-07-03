import { Reveal } from "./Reveal";
import { Eyebrow } from "./Eyebrow";

export function About() {
  return (
    <section id="sobre" className="border-t border-line/60 py-24 md:py-32">
      <div className="mx-auto max-w-content px-6">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-[0.4fr_0.6fr] lg:gap-20">
          <Reveal>
            <Eyebrow>Sobre</Eyebrow>
            <h2 className="mt-5 font-display text-3xl font-semibold leading-tight tracking-tight text-white sm:text-4xl">
              Não vendemos tecnologia. Vendemos resultado.
            </h2>
          </Reveal>

          <Reveal delay={0.1}>
            <div className="space-y-6 text-lg leading-relaxed text-muted">
              <p>
                A Menezes Studio existe para transformar a forma como empresas
                operam. Sistemas confusos, processos manuais e presença digital
                fraca custam tempo e dinheiro — nós resolvemos isso.
              </p>
              <p>
                Cada projeto é construído sob medida, com engenharia sólida e
                design premium, para gerar organização, eficiência e
                credibilidade. Tecnologia é o meio. Crescimento é o objetivo.
              </p>
              <div className="grid grid-cols-2 gap-6 pt-4 sm:grid-cols-4">
                {[
                  { k: "100%", v: "Sob medida" },
                  { k: "95+", v: "Lighthouse" },
                  { k: "24/7", v: "Suporte" },
                  { k: "∞", v: "Escalável" },
                ].map((stat) => (
                  <div key={stat.v}>
                    <p className="font-display text-3xl font-semibold text-white">
                      {stat.k}
                    </p>
                    <p className="mt-1 text-sm text-muted">{stat.v}</p>
                  </div>
                ))}
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

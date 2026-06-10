import { Gem, Sparkles } from "lucide-react";
import { Reveal } from "./Reveal";

export function About() {
  return (
    <Reveal>
    <section
      id="sobre"
      className="px-5 not-first:py-10 bg-[#FAF7F2]"
    >
      <div className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-12 items-center">

        <div>
          <p className="text-[#C9A96E] uppercase tracking-[0.25em] text-sm">
            Sobre a marca
          </p>

          <h2 className="text-4xl md:text-5xl font-light text-[#3A342F] mt-4 leading-tight">
            Elegância delicada em
            cada detalhe
          </h2>

          <p className="text-[#726A63] mt-6 leading-8">
            A Gili Joias nasceu para realçar a beleza feminina
            através de peças delicadas, sofisticadas e
            cuidadosamente selecionadas.
          </p>

          <p className="text-[#726A63] mt-4 leading-8">
            Mais do que acessórios, acreditamos que joias são
            detalhes que refletem personalidade, elegância e
            momentos especiais.
          </p>

          <div className="grid grid-cols-2 gap-4 mt-10">

            <div className="bg-white flex flex-col items-center text-center rounded-xl p-5 border border-[#EFE5D8]">
              <Gem className="text-[#C9A96E]" />

              <h3 className="mt-4 text-[#3A342F] text-lg">
                Qualidade Premium
              </h3>
            </div>

            <div className="bg-white rounded-xl flex flex-col items-center text-center p-5 border border-[#EFE5D8]">
              <Sparkles className="text-[#C9A96E]" />

              <h3 className="mt-4 text-[#3A342F] text-lg">
                Delicadeza Feminina
              </h3>
            </div>
          </div>
        </div>

        <div className="md:hidden lg:flex">
          <img
            src="https://images.unsplash.com/photo-1588444837495-c6cfeb53f32d?q=80&w=1200"
            alt=""
            className="rounded-xl h-70 md:h-full object-cover w-full"
          />
        </div>
      </div>
    </section>
    </Reveal>
  );
}

export default About
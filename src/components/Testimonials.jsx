import { Star } from "lucide-react";
import { Reveal } from "./Reveal";

export function Testimonials() {
  const reviews = [
    {
      name: "Mariana",
      text: "As peças são ainda mais lindas pessoalmente. A qualidade me surpreendeu e chegou tudo impecável.",
    },
    {
      name: "Fernanda",
      text: "Delicadas, sofisticadas e muito elegantes. Já virou minha loja favorita de joias.",
    },
    {
      name: "Amanda",
      text: "Atendimento incrível e joias maravilhosas. Recebi vários elogios usando minhas peças.",
    },
  ];

  return (
    <section className="py-24 px-5 bg-[#FCF8F3]">
      <div className="max-w-7xl mx-auto">

        {/* header */}
        <div className="text-center">
          <p className="text-[#C9A96E] uppercase tracking-[0.25em] text-sm">
            Depoimentos
          </p>

          <h2 className="text-4xl md:text-5xl font-light mt-3 text-[#3A342F]">
            O que nossas clientes dizem
          </h2>

          <p className="text-[#7A726B] mt-5 max-w-xl mx-auto">
            A delicadeza das peças refletida em experiências
            que encantam.
          </p>
        </div>

        {/* cards */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5 mt-14">
          {reviews.map((review, index) => (
            <Reveal key={index}>
              <div
                key={index}
                className="group h-full bg-white rounded-xl border border-[#EEE2D3] last:md:col-span-2 last:lg:col-span-1  p-8 transition duration-300 hover:-translate-y-1"
              >
                {/* estrelas */}
                <div className="flex gap-1 mb-6">
                  {[...Array(5)].map((_, i) => (
                    <Star
                      key={i}
                      size={18}
                      className="fill-[#C9A96E] text-[#C9A96E]"
                    />
                  ))}
                </div>

                {/* quote */}
                <div className="mb-6">
                  <span className="text-5xl text-[#E8D6B5] font-serif leading-none">
                    “
                  </span>

                  <p className="text-[#6F655D] leading-8 -mt-4">
                    {review.text}
                  </p>
                </div>

                {/* cliente */}
                <div className="pt-5 border-t border-[#F3E7D8]">
                  <h3 className="text-[#3A342F] text-lg">
                    {review.name}
                  </h3>

                  <span className="text-[#A09489] text-sm">
                    Cliente verificada
                  </span>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Testimonials;
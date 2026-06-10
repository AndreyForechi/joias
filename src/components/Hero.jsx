import { motion } from "framer-motion";
import {
  Sparkles,
  ArrowRight,
  MessageCircle,
} from "lucide-react";

export function Hero() {
  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center overflow-hidden pt-28 pb-20"
    >
      {/* blur background */}
      <div className="absolute top-[-120px] left-[-120px] w-[420px] h-[420px] bg-[#C9A96E]/10 rounded-full blur-[140px]" />

      <div className="absolute bottom-[-120px] right-[-120px] w-[420px] h-[420px] bg-[#EFE3D6] rounded-full blur-[140px]" />

      <div className="max-w-7xl mx-auto px-5 sm:px-6 relative z-10 w-full grid lg:grid-cols-2 gap-14 items-center">

        {/* texto */}
        <motion.div
          initial={{ opacity: 0, y: 35 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          className="flex flex-col"
        >
          {/* badge */}
          <div className="mb-6 inline-flex w-fit items-center gap-2 rounded-full border border-[#E9DED0] bg-white px-4 py-2 shadow-sm">
            <Sparkles
              size={16}
              className="text-[#C9A96E]"
            />

            <span className="text-sm text-[#766D66]">
              Elegância em cada detalhe
            </span>
          </div>

          {/* titulo */}
          <h1 className="text-[42px] sm:text-[58px] lg:text-[72px] leading-[1.05] tracking-[-0.03em] text-[#3A342F] font-light">
            Descubra joias que
            <span className="block text-[#C9A96E] italic">
              iluminam sua essência
            </span>
          </h1>

          {/* descrição */}
          <p className="text-[#6F655D] text-[16px] sm:text-lg mt-6 max-w-xl leading-8">
            Peças delicadas, sofisticadas e
            cuidadosamente selecionadas para
            realçar sua beleza em qualquer ocasião.
          </p>

          {/* botões */}
          <div className="grid grid-cols-2 gap-4 mt-10">

            <a
              href="#catalogo"
              className="group px-6 py-4 bg-[#C9A96E] text-white rounded-lg flex items-center justify-center gap-2 transition duration-300 shadow-sm hover:scale-[1.02]"
            >
              Ver catálogo

              <ArrowRight
                size={18}
                className="transition group-hover:translate-x-1"
              />
            </a>

            <a
              href="https://wa.me/5547999999999"
              target="_blank"
              rel="noopener noreferrer"
              className="px-6 py-4 border border-[#E8DED2] bg-white rounded-lg flex items-center justify-center gap-2 text-[#3A342F] hover:bg-[#F8F3EE] transition"
            >
              <MessageCircle size={18} />
              WhatsApp
            </a>
          </div>

          {/* social proof */}
          <div className="flex items-center justify-center gap-7 mt-12">

            <div>
              <h3 className="text-2xl text-[#3A342F] font-light">
                +500
              </h3>

              <p className="text-sm text-[#8B8178]">
                Clientes satisfeitas
              </p>
            </div>

            <div className="w-px h-10 bg-[#E6DCCF]" />

            <div>
              <h3 className="text-2xl text-[#3A342F] font-light">
                4.9★
              </h3>

              <p className="text-sm text-[#8B8178]">
                Avaliação média
              </p>
            </div>
          </div>
        </motion.div>

        {/* catalog preview */}
        <motion.div
          initial={{ opacity: 0, scale: 0.97 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8 }}
          className="w-full flex justify-center"
        >
          <div className="w-full max-w-md">

            {/* destaque */}
            <div className="relative rounded-xl overflow-hidden bg-[#F5EFE8] shadow-[0_10px_40px_rgba(0,0,0,0.05)]">
              <img
                src="https://images.unsplash.com/photo-1617038220319-276d3cfab638?q=80&w=1200"
                alt="colar"
                className="w-full h-[420px] sm:h-[500px] object-cover"
              />

              <div className="absolute inset-0 bg-gradient-to-t from-black/35 via-black/10 to-transparent" />

              <div className="absolute bottom-0 left-0 right-0 p-6">
                <span className="text-white/80 text-xs uppercase tracking-[0.25em]">
                  Nova coleção
                </span>

                <div className="flex justify-between items-end mt-2">
                  <div>
                    <h3 className="text-white text-2xl font-light">
                      Elegance Gold
                    </h3>

                    <p className="text-white/70 text-sm mt-1">
                      Delicadeza e sofisticação
                    </p>
                  </div>

                  <span className="text-white text-lg">
                    R$149
                  </span>
                </div>
              </div>
            </div>

            {/* menores */}
            <div className="grid grid-cols-2 gap-4 mt-4">

              <div>
                <div className="rounded-xl overflow-hidden bg-[#F8F3EE]">
                  <img
                    src="https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?q=80&w=1200"
                    alt="brinco"
                    className="w-full h-[180px] object-cover"
                  />
                </div>

                <div className="mt-3 px-1">
                  <h4 className="text-[#3A342F] text-sm">
                    Pearl Glow
                  </h4>

                  <div className="flex justify-between mt-1">
                    <span className="text-[#8B8178] text-sm">
                      Brincos
                    </span>

                    <span className="text-[#C9A96E] text-sm">
                      R$89
                    </span>
                  </div>
                </div>
              </div>

              <div>
                <div className="rounded-xl overflow-hidden bg-[#F8F3EE]">
                  <img
                    src="https://images.unsplash.com/photo-1635767798638-3e25273a8236?q=80&w=1200"
                    alt="anel"
                    className="w-full h-[180px] object-cover"
                  />
                </div>

                <div className="mt-3 px-1">
                  <h4 className="text-[#3A342F] text-sm">
                    Golden Ring
                  </h4>

                  <div className="flex justify-between mt-1">
                    <span className="text-[#8B8178] text-sm">
                      Anéis
                    </span>

                    <span className="text-[#C9A96E] text-sm">
                      R$119
                    </span>
                  </div>
                </div>
              </div>

            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

export default Hero;
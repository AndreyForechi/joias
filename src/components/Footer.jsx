import {
  MessageCircle,
  MapPin,
} from "lucide-react";

export function Footer() {
  return (
    
    <footer className="relative overflow-hidden border-t border-[#ECE1D4] bg-[#FCF8F3] px-5 pt-20 pb-10">
      {/* blur */}
      <div className="absolute bottom-0 right-0 w-[300px] h-[300px] bg-[#C9A96E]/10 rounded-full blur-[120px]" />

      <div className="relative z-10 max-w-7xl mx-auto">

        {/* top */}
        <div className="grid md:grid-cols-3 gap-12 pb-14 border-b border-[#ECE1D4]">

          {/* marca */}
          <div>
            <span className="text-[#C9A96E] uppercase tracking-[0.2em] text-sm">
              Gili Joias
            </span>

            <h2 className="text-3xl font-light text-[#3A342F] mt-3 leading-tight">
              Elegância em
              cada detalhe
            </h2>

            <p className="text-[#7B726A] mt-5 leading-7 max-w-sm">
              Joias delicadas e sofisticadas
              para mulheres que valorizam
              beleza, elegância e autenticidade.
            </p>
          </div>

          {/* navegação */}
          <div>
            <h3 className="text-[#3A342F] text-lg mb-5">
              Navegação
            </h3>

            <div className="flex flex-col gap-4 text-[#756B63]">
              <a
                href="#home"
                className="hover:text-[#C9A96E] transition"
              >
                Início
              </a>

              <a
                href="#catalogo"
                className="hover:text-[#C9A96E] transition"
              >
                Catálogo
              </a>

              <a
                href="#sobre"
                className="hover:text-[#C9A96E] transition"
              >
                Sobre
              </a>

              <a
                href="#contato"
                className="hover:text-[#C9A96E] transition"
              >
                Contato
              </a>
            </div>
          </div>

          {/* contato */}
          <div>
            <h3 className="text-[#3A342F] text-lg mb-5">
              Contato
            </h3>

            <div className="flex flex-col gap-4">

              <a
                href="https://wa.me/5547999999999"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-3 text-[#756B63] hover:text-[#C9A96E] transition"
              >
                <MessageCircle size={18} />
                WhatsApp
              </a>

              <a
                href="https://instagram.com/gilijoias"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-3 text-[#756B63] hover:text-[#C9A96E] transition"
              >
                <div size={18} />
                @gilijoias
              </a>

              <div className="flex items-center gap-3 text-[#756B63]">
                <MapPin size={18} />
                Jacupmemba
              </div>
            </div>
          </div>
        </div>

        {/* bottom */}
        <div className="pt-8 flex flex-col md:flex-row justify-between items-center gap-4">

          <p className="text-[#94897E] text-sm text-center md:text-left">
            © 2026 Gili Joias — Todos os direitos reservados.
          </p>

          <p className="text-[#B6AA9D] text-sm">
            Feito com elegância ✦
          </p>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
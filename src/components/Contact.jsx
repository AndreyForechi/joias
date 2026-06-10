import { MessageCircle, Sparkles } from "lucide-react";

export function Contact() {
    return (
        <section
            id="contato"
            className="px-5 py-24 bg-[#FAF7F2]"
        >
            <div className="max-w-6xl mx-auto">

                <div className="relative overflow-hidden rounded-[40px] border border-[#E8DED2] bg-[#FDFBF8] px-8 py-14 md:px-16 md:py-20">

                    {/* glow sutil */}
                    <div className="absolute top-0 right-0 w-[300px] h-[300px] bg-[#C9A96E]/10 blur-[100px]" />

                    <div className="relative z-10 grid lg:grid-cols-2 gap-10 items-center">

                        {/* texto */}
                        <div>
                            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#C9A96E]/10 border border-[#E7D8BF]">
                                <Sparkles
                                    size={16}
                                    className="text-[#C9A96E]"
                                />

                                <span className="text-sm text-[#8A7F74]">
                                    Atendimento personalizado
                                </span>
                            </div>

                            <h2 className="text-4xl md:text-5xl text-[#3A342F] font-light mt-6 leading-tight">
                                Encontrou sua
                                <span className="block text-[#C9A96E] italic">
                                    joia ideal?
                                </span>
                            </h2>

                            <p className="text-[#7B726A] mt-5 leading-8 max-w-lg">
                                Fale conosco e descubra peças exclusivas,
                                delicadas e sofisticadas para realçar
                                ainda mais sua essência.
                            </p>
                        </div>

                        {/* botão */}
                        <div className="flex lg:justify-end">
                            <a
                                href="https://wa.me/5547999999999"
                                target="_blank"
                                rel="noopener noreferrer"
                                className="group w-full sm:w-auto inline-flex items-center justify-center gap-3 rounded-full bg-[#C9A96E] px-8 py-5 text-white transition duration-300 hover:scale-[1.02]"
                            >
                                <MessageCircle
                                    size={20}
                                    className="transition group-hover:rotate-12"
                                />

                                <span className="text-lg">
                                    Chamar no WhatsApp
                                </span>
                            </a>
                        </div>

                    </div>
                </div>
            </div>
        </section>
    );
}

export default Contact;
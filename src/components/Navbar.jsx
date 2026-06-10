import { useState } from "react";
import {
    Menu,
    X,
    Gem,
    MessageCircle,
} from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

export function Navbar() {
    const [open, setOpen] = useState(false);

    const navItems = [
        {
            name: "Início",
            href: "#home",
        },
        {
            name: "Catálogo",
            href: "#catalogo",
        },
        {
            name: "Sobre",
            href: "#sobre",
        },
        {
            name: "Contato",
            href: "#contato",
        },
    ];

    return (
        <>
            {/* navbar */}
            <motion.header
                initial={{ y: -80, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ duration: 0.7 }}
                className="fixed top-0 left-0 w-full z-50"
            >
                <div className="border border-[#E8DED2] bg-white/80 backdrop-blur-xl shadow-sm">
                    <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">

                        {/* logo */}
                        <a
                            href="#home"
                            className="flex items-center gap-3"
                        >
                            <div className="w-10 h-10 rounded-full bg-[#C9A96E]/10 flex items-center justify-center">
                                <Gem
                                    size={18}
                                    className="text-[#C9A96E]"
                                />
                            </div>

                            <div>
                                <h1 className="text-[#3A342F] tracking-[0.18em] text-sm md:text-base">
                                    GILI JOIAS
                                </h1>

                                <p className="text-[10px] text-[#9B9085] uppercase tracking-[0.2em]">
                                    Elegância delicada
                                </p>
                            </div>
                        </a>

                        {/* desktop nav */}
                        <nav className="hidden md:flex items-center gap-10">
                            {navItems.map((item) => (
                                <a
                                    key={item.name}
                                    href={item.href}
                                    className="text-[#5F564F] hover:text-[#C9A96E] transition"
                                >
                                    {item.name}
                                </a>
                            ))}
                        </nav>

                        {/* desktop button */}
                        <a
                            href="https://wa.me/5547999999999"
                            target="_blank"
                            className="hidden md:flex items-center gap-2 rounded-full bg-[#C9A96E] px-5 py-3 text-white hover:scale-[1.02] transition"
                        >
                            <MessageCircle size={18} />
                            WhatsApp
                        </a>

                        {/* mobile button */}
                        <button
                            onClick={() => setOpen(true)}
                            className="md:hidden w-11 h-11 rounded-full border border-[#E7DCCF] flex items-center justify-center bg-white"
                        >
                            <Menu
                                size={22}
                                className="text-[#3A342F]"
                            />
                        </button>
                    </div>
                </div>
            </motion.header>

            {/* mobile menu */}
            <AnimatePresence>
                {open && (
                    <>
                        {/* overlay */}
                        <motion.div
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            exit={{ opacity: 0 }}
                            onClick={() => setOpen(false)}
                            className="fixed inset-0 bg-black/20 backdrop-blur-sm z-[90]"
                        />

                        {/* menu */}
                        <motion.div
                            initial={{ y: -40, opacity: 0 }}
                            animate={{ y: 0, opacity: 1 }}
                            exit={{ y: -40, opacity: 0 }}
                            transition={{ duration: 0.25 }}
                            className="fixed top-4 left-4 right-4 z-[99]"
                        >
                            <div className="rounded-lg bg-[#FCF8F3] border border-[#E8DED2] p-6 shadow-xl">

                                {/* top */}
                                <div className="flex items-center justify-between mb-8">

                                    <div>
                                        <h2 className="tracking-[0.18em] text-[#3A342F]">
                                            GILI JOIAS
                                        </h2>

                                        <p className="text-xs text-[#998F84] mt-1">
                                            Elegância delicada
                                        </p>
                                    </div>

                                    <button
                                        onClick={() => setOpen(false)}
                                        className="w-11 h-11 rounded-full bg-white border border-[#E7DCCF] flex items-center justify-center"
                                    >
                                        <X
                                            size={20}
                                            className="text-[#3A342F]"
                                        />
                                    </button>
                                </div>

                                {/* links */}
                                <div className="flex flex-col gap-2">
                                    {navItems.map((item) => (
                                        <a
                                            key={item.name}
                                            href={item.href}
                                            onClick={() => setOpen(false)}
                                            className="rounded-[22px] px-5 py-4 text-[#4E4640] bg-white border border-[#EFE5D8]"
                                        >
                                            {item.name}
                                        </a>
                                    ))}
                                </div>

                                {/* whatsapp */}
                                <a
                                    href="https://wa.me/5547999999999"
                                    target="_blank"
                                    className="mt-6 w-full rounded-full bg-[#C9A96E] text-white flex items-center justify-center gap-2 py-4"
                                >
                                    <MessageCircle size={18} />
                                    Falar no WhatsApp
                                </a>
                            </div>
                        </motion.div>
                    </>
                )}
            </AnimatePresence>
        </>
    );
}

export default Navbar
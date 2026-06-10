import {
    useState,
    useEffect,
} from "react";

import {
    ArrowUpRight,
    Sparkles,
} from "lucide-react";

import { Reveal } from "./Reveal";
import { getProducts } from "../services/products";


export function Catalog() {
    const [selected, setSelected] =
        useState("Todos");

    const [products, setProducts] =
        useState([]);

    const [loading, setLoading] =
        useState(true);

    const [imageIndex, setImageIndex] = useState({});
    const [isTransitioning, setIsTransitioning] = useState({});



    function removeExistingImage(url) {
        setEditImages((prev) => prev.filter((img) => img !== url));
        setRemovedImages((prev) => [...prev, url]);
    }

    function changeImage(productId, imagesLength, direction) {
        setIsTransitioning((prev) => ({
            ...prev,
            [productId]: true,
        }));

        setTimeout(() => {
            setImageIndex((prev) => ({
                ...prev,
                [productId]:
                    ((prev[productId] || 0) + direction + imagesLength) % imagesLength,
            }));

            setIsTransitioning((prev) => ({
                ...prev,
                [productId]: false,
            }));
        }, 150);
    }

    const categories = [
        "Todos",
        "Brincos",
        "Anéis",
        "Colares",
        "Pulseiras",
    ];

    // carregar produtos
    useEffect(() => {
        async function loadProducts() {
            try {
                const data =
                    await getProducts();

                setProducts(data || []);
            } catch (error) {
                console.error(
                    "Erro ao buscar produtos:",
                    error
                );
            } finally {
                setLoading(false);
            }
        }

        loadProducts();
    }, []);

    // filtro
    const filteredProducts =
        selected === "Todos"
            ? products
            : products.filter(
                (item) =>
                    item.category === selected
            );

    // whatsapp
    function sendWhatsapp(product) {
        const message = `Olá! Tenho interesse na joia ${product.name} ✨`;

        const phone =
            "5547999999999";

        window.open(
            `https://wa.me/${phone}?text=${encodeURIComponent(
                message
            )}`,
            "_blank"
        );
    }

    return (
        <Reveal>
            <section
                id="catalogo"
                className="px-5 py-24 bg-[#FCF8F3]"
            >
                <div className="max-w-7xl mx-auto">

                    {/* header */}
                    <div className="text-center">
                        <p className="text-[#C9A96E] uppercase tracking-[0.25em] text-sm">
                            Coleção exclusiva
                        </p>

                        <h2 className="text-4xl md:text-5xl font-light text-[#3A342F] mt-3">
                            Nosso Catálogo
                        </h2>

                        <p className="text-[#7A726B] mt-5 max-w-xl mx-auto leading-7">
                            Descubra peças selecionadas
                            com delicadeza,
                            sofisticação e brilho
                            único.
                        </p>
                    </div>

                    {/* filtros */}
                    <div className="flex sm:justify-center gap-3 overflow-x-auto mt-12 pb-2 no-scrollbar">
                        {categories.map(
                            (category) => (
                                <button
                                    key={category}
                                    onClick={() =>
                                        setSelected(
                                            category
                                        )
                                    }
                                    className={`px-6 py-3 rounded-xl whitespace-nowrap transition duration-300
                  ${selected ===
                                            category
                                            ? "bg-[#C9A96E] text-white shadow-sm"
                                            : "bg-white border border-[#E9DED0] text-[#6E655D] hover:bg-[#F8F3EE]"
                                        }`}
                                >
                                    {category}
                                </button>
                            )
                        )}
                    </div>

                    {/* loading */}
                    {loading && (
                        <div className="text-center py-20 text-[#8B8178]">
                            Carregando catálogo...
                        </div>
                    )}

                    {/* vazio */}
                    {!loading &&
                        filteredProducts.length ===
                        0 && (
                            <div className="text-center py-20">
                                <h3 className="text-[#3A342F] text-xl">
                                    Nenhuma joia encontrada
                                </h3>

                                <p className="text-[#8B8178] mt-2">
                                    Produtos serão
                                    adicionados em breve!
                                </p>
                            </div>
                        )}

                    {/* cards */}
                    {!loading &&
                        filteredProducts.length >
                        0 && (
                            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-5 mt-12">

                                {filteredProducts.map(

                                    (
                                        product,
                                        index
                                    ) => {
                                        const images = product.images || [];
                                        const currentIndex = imageIndex[product.id] || 0;
                                        return (<Reveal

                                            key={
                                                product.id
                                            }
                                            delay={
                                                index * 0.05
                                            }
                                        >

                                            <div className="group">

                                                {/* imagem */}
                                                <div className="relative overflow-hidden rounded-xl bg-[#F6F0E9] border border-[#EFE4D8]">

                                                    {/* badge */}
                                                    {product.featured && (
                                                        <div className="absolute top-3 left-3 z-10">
                                                            <div className="flex items-center gap-1 rounded-xl bg-white/90 backdrop-blur-sm px-3 py-2 border border-[#EEE2D3] shadow-sm">

                                                                <Sparkles
                                                                    size={12}
                                                                    className="text-[#C9A96E]"
                                                                />

                                                                <span className="text-[11px] text-[#766D66] uppercase tracking-[0.12em]">
                                                                    Destaque
                                                                </span>
                                                            </div>
                                                        </div>
                                                    )}

                                                    <img
                                                        src={images[currentIndex] || "/placeholder.jpg"}
                                                        alt={product.name}
                                                        className={`w-full h-[240px] md:h-[340px] object-cover transition-all duration-300 ease-out
    ${isTransitioning[product.id] ? "scale-105" : "opacity-100 blur-0 scale-100"}
  `}
                                                    />

                                                    {images.length > 1 && (
                                                        <>
                                                            {/* botão esquerda */}
                                                            <button
                                                                onClick={() => changeImage(product.id, images.length, -1)}
                                                                className="absolute left-2 top-1/2 -translate-y-1/2 bg-white/80 backdrop-blur-sm w-8 h-8 rounded-full shadow flex items-center justify-center"
                                                            >
                                                                ‹
                                                            </button>

                                                            {/* botão direita */}
                                                            <button
                                                                onClick={() => changeImage(product.id, images.length, 1)}
                                                                className="absolute right-2 top-1/2 -translate-y-1/2 bg-white/80 backdrop-blur-sm w-8 h-8 rounded-full shadow flex items-center justify-center"
                                                            >
                                                                ›
                                                            </button>
                                                        </>
                                                    )}

                                                    {/* overlay desktop */}
                                                    <div className="absolute inset-x-4 bottom-4 hidden md:block opacity-0 translate-y-4 transition duration-300 group-hover:opacity-100 group-hover:translate-y-0">

                                                        <button
                                                            onClick={() =>
                                                                sendWhatsapp(
                                                                    product
                                                                )
                                                            }
                                                            className="w-full cursor-pointer rounded-lg bg-white py-4 text-[#3A342F] shadow-xl border border-[#EFE4D8] flex items-center justify-center gap-2 hover:scale-[1.01] active:scale-[0.99] transition"
                                                        >
                                                            Tenho
                                                            interesse

                                                            <ArrowUpRight
                                                                size={
                                                                    18
                                                                }
                                                            />
                                                        </button>
                                                    </div>
                                                </div>

                                                {/* info */}
                                                <div className="mt-4 px-1">

                                                    <span className="text-[11px] uppercase tracking-[0.18em] text-[#A89B8C]">
                                                        {
                                                            product.category
                                                        }
                                                    </span>

                                                    <div className="flex justify-between items-start gap-2 mt-1">

                                                        <div>
                                                            <h3 className="text-[#3A342F] font-light text-base md:text-lg leading-snug">
                                                                {
                                                                    product.name
                                                                }
                                                            </h3>
                                                        </div>


                                                    </div>
                                                    <span className="text-[#C9A96E] text-base md:text-lg whitespace-nowrap">
                                                        R$
                                                        {Number(
                                                            product.price
                                                        ).toLocaleString('pt-BR')}
                                                    </span>

                                                    {/* mobile */}
                                                    <button
                                                        onClick={() =>
                                                            sendWhatsapp(
                                                                product
                                                            )
                                                        }
                                                        className="md:hidden mt-4 w-full rounded-lg border border-[#E5D7C3] bg-white py-3 flex items-center justify-center gap-2 text-[#3A342F] hover:bg-[#C9A96E] hover:text-white transition"
                                                    >
                                                        Tenho
                                                        Interesse

                                                        <ArrowUpRight
                                                            size={18}
                                                        />
                                                    </button>
                                                </div>
                                            </div>
                                        </Reveal>
                                        )

                                    }
                                )}
                            </div>
                        )}
                </div>
            </section>
        </Reveal>
    );
}

export default Catalog;
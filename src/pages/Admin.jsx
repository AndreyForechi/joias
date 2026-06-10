import { useEffect, useState } from "react";
import {
    ImagePlus,
    Save,
    Pencil,
    Trash2,
    Star,
} from "lucide-react";

import {
    createProduct,
    getProducts,
} from "../services/products";

import { uploadImages } from "../services/upload";

export default function Admin() {
    const [products, setProducts] =
        useState([]);

    const [loading, setLoading] =
        useState(true);

    const [images, setImages] =
        useState([]);

    const [formData, setFormData] =
        useState({
            name: "",
            category: "Brincos",
            price: "",
            description: "",
            featured: false,
        });

    async function loadProducts() {
        try {
            const data =
                await getProducts();

            setProducts(data || []);
        } catch (error) {
            console.error(error);
        } finally {
            setLoading(false);
        }
    }

    useEffect(() => {
        loadProducts();
    }, []);

    function handleChange(e) {
        const {
            name,
            value,
            checked,
            type,
        } = e.target;

        setFormData((prev) => ({
            ...prev,
            [name]:
                type === "checkbox"
                    ? checked
                    : value,
        }));
    }

    function handleImages(e) {
        const files = Array.from(
            e.target.files
        );

        setImages((prev) => [
            ...prev,
            ...files,
        ]);
    }

    function removeImage(index) {
        setImages((prev) =>
            prev.filter(
                (_, i) => i !== index
            )
        );
    }

    async function handleSubmit(e) {
        e.preventDefault();

        try {
            const imageUrls =
                await uploadImages(images);

            const product = {
                ...formData,
                price: Number(
                    formData.price
                ),
                images: imageUrls,
            };

            await createProduct(product);

            await loadProducts();

            setFormData({
                name: "",
                category: "Brincos",
                price: "",
                description: "",
                featured: false,
            });

            setImages([]);

            alert(
                "Produto criado!"
            );
        } catch (error) {
            console.error(error);
            alert("Erro ao salvar");
        }
    }

    return (
        <section className="min-h-screen bg-zinc-50 p-6">

            <div className="max-w-6xl mx-auto">

                <div className="mb-8">
                    <h1 className="text-4xl font-semibold text-zinc-900">
                        Dashboard
                    </h1>

                    <p className="text-zinc-500 mt-2">
                        Gerencie seus produtos
                    </p>
                </div>

                {/* form */}
                <div className="bg-white rounded-3xl border border-zinc-200 p-6 shadow-sm">

                    <h2 className="text-xl font-semibold mb-6">
                        Novo Produto
                    </h2>

                    <form
                        onSubmit={handleSubmit}
                        className="grid gap-5"
                    >
                        <input
                            name="name"
                            placeholder="Nome do produto"
                            value={formData.name}
                            onChange={handleChange}
                            className="border rounded-2xl px-4 py-4"
                        />

                        <div className="grid md:grid-cols-2 gap-4">

                            <select
                                name="category"
                                value={
                                    formData.category
                                }
                                onChange={
                                    handleChange
                                }
                                className="border rounded-2xl px-4 py-4"
                            >
                                <option>
                                    Brincos
                                </option>
                                <option>
                                    Anéis
                                </option>
                                <option>
                                    Colares
                                </option>
                                <option>
                                    Pulseiras
                                </option>
                            </select>

                            <input
                                type="number"
                                name="price"
                                placeholder="Preço"
                                value={
                                    formData.price
                                }
                                onChange={
                                    handleChange
                                }
                                className="border rounded-2xl px-4 py-4"
                            />
                        </div>

                        <textarea
                            rows={4}
                            name="description"
                            placeholder="Descrição"
                            value={
                                formData.description
                            }
                            onChange={
                                handleChange
                            }
                            className="border rounded-2xl px-4 py-4"
                        />

                        {/* imagens */}
                        <label className="border-2 border-dashed rounded-3xl p-8 cursor-pointer flex flex-col items-center justify-center hover:border-zinc-400 transition">

                            <input
                                type="file"
                                multiple
                                hidden
                                accept="image/*"
                                onChange={
                                    handleImages
                                }
                            />

                            <ImagePlus
                                size={36}
                            />

                            <p className="mt-3 text-zinc-600">
                                Adicionar imagens
                            </p>
                        </label>

                        {/* preview */}
                        {images.length >
                            0 && (
                                <div className="flex gap-3 flex-wrap">
                                    {images.map(
                                        (
                                            image,
                                            index
                                        ) => (
                                            <div
                                                key={index}
                                                className="relative"
                                            >
                                                <img
                                                    src={URL.createObjectURL(
                                                        image
                                                    )}
                                                    className="w-24 h-24 rounded-2xl object-cover"
                                                />

                                                <button
                                                    type="button"
                                                    onClick={() =>
                                                        removeImage(
                                                            index
                                                        )
                                                    }
                                                    className="absolute -top-2 -right-2 bg-red-500 text-white w-6 h-6 rounded-full"
                                                >
                                                    ×
                                                </button>
                                            </div>
                                        )
                                    )}
                                </div>
                            )}

                        <label className="flex items-center gap-3">
                            <input
                                type="checkbox"
                                name="featured"
                                checked={
                                    formData.featured
                                }
                                onChange={
                                    handleChange
                                }
                            />

                            Produto em destaque
                        </label>

                        <button
                            type="submit"
                            className="bg-black text-white rounded-2xl py-4 flex items-center justify-center gap-2 hover:opacity-90 transition"
                        >
                            <Save size={18} />
                            Salvar Produto
                        </button>
                    </form>
                </div>

                {/* lista */}
                <div className="mt-10">

                    <h2 className="text-2xl font-semibold mb-5">
                        Produtos cadastrados
                    </h2>

                    <div className="flex flex-col gap-4">

                        {loading ? (
                            <p>
                                Carregando...
                            </p>
                        ) : (
                            products.map(
                                (product) => (
                                    <div
                                        key={
                                            product.id
                                        }
                                        className="bg-white border border-zinc-200 rounded-3xl p-4 flex items-center justify-between"
                                    >
                                        <div className="flex items-center gap-4">

                                            <img
                                                src={
                                                    product
                                                        .images?.[0]
                                                }
                                                className="w-20 h-20 rounded-2xl object-cover"
                                            />

                                            <div>
                                                <h3 className="font-semibold text-zinc-900">
                                                    {
                                                        product.name
                                                    }
                                                </h3>

                                                <p className="text-zinc-500 text-sm">
                                                    {
                                                        product.category
                                                    }
                                                </p>

                                                <p className="font-medium mt-1">
                                                    R$
                                                    {Number(
                                                        product.price
                                                    ).toLocaleString(
                                                        "pt-BR"
                                                    )}
                                                </p>

                                                {product.featured && (
                                                    <div className="flex items-center gap-1 text-amber-500 text-sm mt-1">
                                                        <Star size={14} />
                                                        Destaque
                                                    </div>
                                                )}
                                            </div>
                                        </div>

                                        <div className="flex gap-2">

                                            <button className="bg-blue-50 text-blue-600 rounded-xl px-4 py-3 flex items-center gap-2">
                                                <Pencil size={16} />
                                                Editar
                                            </button>

                                            <button className="bg-red-50 text-red-600 rounded-xl px-4 py-3 flex items-center gap-2">
                                                <Trash2 size={16} />
                                                Excluir
                                            </button>

                                        </div>
                                    </div>
                                )
                            )
                        )}
                    </div>
                </div>
            </div>
        </section>
    );
}
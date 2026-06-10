import { supabase } from "../lib/supabase";

export async function uploadImages(
    files
) {
    const imageUrls = [];

    for (const file of files) {
        const fileName = `${Date.now()}-${Math.random()}-${file.name}`;

        const { error } =
            await supabase.storage
                .from("products")
                .upload(fileName, file);

        if (error) {
            throw error;
        }

        const { data } =
            supabase.storage
                .from("products")
                .getPublicUrl(fileName);

        imageUrls.push(
            data.publicUrl
        );
    }

    return imageUrls;
}

export async function deleteImageFromStorage(url) {
    // pega só o path do arquivo
    const path = url.split("/storage/v1/object/public/products/")[1];

    if (!path) return;

    const { error } = await supabase.storage
        .from("products")
        .remove([path]);

    if (error) {
        console.error("Erro ao deletar imagem:", error);
    }
}
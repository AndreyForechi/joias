import { supabase } from "../lib/supabase";

// LISTAR
export async function getProducts() {
  const { data, error } =
    await supabase
      .from("products")
      .select("*")
      .order("created_at", {
        ascending: false,
      });

  if (error) throw error;

  return data;
}

// CRIAR
export async function createProduct(
  product
) {
  const { data, error } =
    await supabase
      .from("products")
      .insert([product])
      .select()
      .single();

  if (error) throw error;

  return data;
}

// UPDATE
export async function updateProduct(
  id,
  updatedProduct
) {
  const { data, error } =
    await supabase
      .from("products")
      .update(updatedProduct)
      .eq("id", id)
      .select()
      .single();

  if (error) throw error;

  return data;
}

// DELETE
export async function deleteProduct(
  id
) {
  const { error } =
    await supabase
      .from("products")
      .delete()
      .eq("id", id);

  if (error) throw error;

  return true;
}
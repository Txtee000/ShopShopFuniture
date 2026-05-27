import { NextResponse } from "next/server";
import { createClient } from "@/lib/supabase/server";

export async function GET() {
  const supabase = await createClient();

  const { data, error } = await supabase
    .from("products")
    .select(`
      product_id,
      product_name,
      product_rating,
      product_slug,
      product_status,
      categories (
        category_id,
        category_name,
        category_slug
      ),
      product_variants (
        product_var_id,
        color,
        product_var_price,
        product_var_sku,
        product_var_status,
        product_var_amount,
        product_images (
          image_url,
          sort_order
        )
      )
    `)
    .eq("product_status", "active");

  if (error) {
    return NextResponse.json(
      { message: "Failed to fetch products" },
      { status: 500 }
    );
  }
  return NextResponse.json({
    products: data,
  });
}

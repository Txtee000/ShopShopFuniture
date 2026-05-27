
import { NextResponse } from "next/server";
import { createClient } from "@/lib/supabase/server";

type Params = {
  params: Promise<{
    productId: string;
  }>;
};

export async function GET(_ : Request, { params }: Params){
    const {productId} = await params;
    const supabase = await createClient();

    const { data, error } = await supabase
    .from("product_variants")
    .select(`
      product_var_id,
      product_id,
      color,
      product_var_price,
      product_var_sku,
      product_var_status,
      product_var_amount,
      product_images (
        product_image_id,
        image_url,
        sort_order
      )
    `)
    .eq("product_id", productId)
    .eq("product_var_status", "active")
    .order("product_var_price", { ascending: true });

  if (error) {
    return NextResponse.json(
      { message: "Failed to fetch product variants" },
      { status: 500 }
    );
  }

  return NextResponse.json({
    variants: data,
  });
}
import { NextResponse } from "next/server";
import { createClient } from "@/lib/supabase/server";


export async function GET() {
    const supabase = await createClient();

    const { data, error } = await supabase
    .from("best_selling_products")
    .select(`
      product_id,
      product_name,
      product_slug,
      product_rating,
      product_status,
      product_var_price,
      color,
      image_url,
      total_sold
    `)
    .eq("product_status", "active")
    .order("total_sold", { ascending: false })
    .limit(10);

    if(error){
        console.error("Failed to fetch best selling products:", error);

        return NextResponse.json(
            { message: "Failed to fetch best selling products" },
            { status: 500 }
        );
    }
    return NextResponse.json({
        products: data,
    });
}
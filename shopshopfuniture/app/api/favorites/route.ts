import { NextResponse } from "next/server";
import { createClient } from "@/lib/supabase/server";


export async function GET(){

    const supabase = await createClient();
     const {
        data: { user },
        error: userError,
    } = await supabase.auth.getUser();

    if (userError || !user) {
        return NextResponse.json(
            { message: "Unauthorized" },
            { status: 401 }
        );
    }

    const { data, error } = await supabase
    .from("favorites")
    .select(`
      product_id,
      products (
        product_id,
        product_name,
        product_slug,
        product_rating,
        product_status,
        product_variants (
          product_var_id,
          color,
          product_var_price,
          product_var_status,
          product_images (
            image_url,
            sort_order
          )
        )
      )
    `)
    .eq("account_id", user.id);

    if (error) {
        return NextResponse.json(
            { message: "Failed to fetch favorites" },
            { status: 500 }
        );
    }

    return NextResponse.json({
        favorites: data,
    });
    
}


export async function POST(request: Request) {
  const { productId } = await request.json();

  const supabase = await createClient();

  const {
    data: { user },
    error: userError,
  } = await supabase.auth.getUser();

  if (userError || !user) {
    return NextResponse.json(
      { message: "Unauthorized" },
      { status: 401 }
    );
  }

  if (!productId) {
    return NextResponse.json(
      { message: "Product id is required" },
      { status: 400 }
    );
  }

  const { error } = await supabase.from("favorites").insert({
    account_id: user.id,
    product_id: productId,
  });

  if (error) {
    return NextResponse.json(
      { message: "Failed to add favorite" },
      { status: 500 }
    );
  }

  return NextResponse.json({
    message: "Favorite added",
  });
}


export async function DELETE(request: Request) {
  const { productId } = await request.json();

  const supabase = await createClient();

  const {
    data: { user },
    error: userError,
  } = await supabase.auth.getUser();

  if (userError || !user) {
    return NextResponse.json(
      { message: "Unauthorized" },
      { status: 401 }
    );
  }

  if (!productId) {
    return NextResponse.json(
      { message: "Product id is required" },
      { status: 400 }
    );
  }

  const { error } = await supabase
    .from("favorites")
    .delete()
    .eq("account_id", user.id)
    .eq("product_id", productId);

  if (error) {
    return NextResponse.json(
      { message: "Failed to remove favorite" },
      { status: 500 }
    );
  }

  return NextResponse.json({
    message: "Favorite removed",
  });
}

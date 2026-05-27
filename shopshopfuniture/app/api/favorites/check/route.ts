import { NextResponse } from "next/server";
import { createClient } from "@/lib/supabase/server";

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const productId = searchParams.get("productId");

  if (!productId) {
    return NextResponse.json(
      { message: "Product id is required" },
      { status: 400 }
    );
  }

  const supabase = await createClient();

  const {
    data: { user },
    error: userError,
  } = await supabase.auth.getUser();

  if (userError || !user) {
    return NextResponse.json(
      { isFavorite: false },
      { status: 401 }
    );
  }

  const { data, error } = await supabase
    .from("favorites")
    .select("product_id")
    .eq("account_id", user.id)
    .eq("product_id", productId)
    .maybeSingle();

  if (error) {
    return NextResponse.json(
      { isFavorite: false },
      { status: 500 }
    );
  }

  return NextResponse.json({
    isFavorite: Boolean(data),
  });
}

import { NextResponse } from "next/dist/server/web/spec-extension/response";
import { createClient } from "@/lib/supabase/server";




export async function GET() {
    const supabase = await createClient();

    const { data: user , error: userError } = await supabase.auth.getUser();

    if (userError) {
        return NextResponse.json({ error: userError.message }, { status: 401 });
    }
    if(!user) {
        return NextResponse.json({ error: "User not authenticated" }, { status: 401 });
    }

    const {data: account, error: accountError} = await supabase.from("accounts").select("*").eq("id", user.user.id).maybeSingle();
    
    if (accountError) {
        return NextResponse.json({ error: accountError.message }, { status: 401 });
    }
    if (!account) {
        return NextResponse.json({ error: "Account not found" }, { status: 404 });
    }

    return NextResponse.json({ account }, { status: 200 });
}


export async function POST() {
  const supabase = await createClient();

  const { error } = await supabase.auth.signOut();

  if (error) {
    return NextResponse.json(
      { message: "Sign out failed" },
      { status: 500 }
    );
  }

  return NextResponse.json({
    message: "Sign out success",
  });
}
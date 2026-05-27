import { NextResponse } from "next/server";
import { createClient } from "@/lib/supabase/server";


export async function POST(request: Request) {
    const supabase = await createClient();

    const { email, password } = await request.json();

    if (!email || !password) {
        return NextResponse.json(
        { message: "Email and password are required" },
        { status: 400 }
        );
    }
    
    const { data, error } = await supabase.auth.signInWithPassword({ email, password });

    if (error) {
        return NextResponse.json({ message: "Login failed" }, { status: 401 });
    }

    return NextResponse.json({ user: data.user, message: "Login successful" }, { status: 200 });
}
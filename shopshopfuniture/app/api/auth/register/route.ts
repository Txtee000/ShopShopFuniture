import { NextResponse } from "next/server";
import { createClient } from "@/lib/supabase/server";


export async function POST(request: Request) {
    const supabase = await createClient();

    const body = await request.json();
    const {
        email,
        password,
        confirmPassword,
        username,
        firstname,
        lastname,
        phone,
    } = body;

    if (!email || !password || !username || !firstname || !lastname || !phone) {
        return NextResponse.json(
            { message: "Please fill in all fields" },
            { status: 400 }
        );
    }
    if (password !== confirmPassword) {
        return NextResponse.json(
            { message: "Passwords do not match" },
            { status: 400 }
        );
    }

    const { data, error } = await supabase.auth.signUp({ email, password });

    if (error) {
        return NextResponse.json({ message: "Registration failed" }, { status: 400 });
    }

    const user = data.user;
    if (!user) {
        return NextResponse.json({ message: "User not found after registration" }, { status: 400 });
    }

    const { error: profileError } = await supabase.from("accounts").insert({
        id: user.id,
        firstname,
        lastname,
        username,
        email,
        phone
    });

    if (profileError) {
        return NextResponse.json({ message: "Failed to create user profile" }, { status: 400 });
    }

    return NextResponse.json({ user, message: "Registration successful" }, { status: 200 });
}
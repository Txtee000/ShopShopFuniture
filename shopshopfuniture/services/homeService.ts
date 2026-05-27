import { createClient } from "@/lib/supabase/client";

async function getUserId() {
    const supabase = createClient();
    const { data, error } = await supabase.auth.getUser();
    if (error || !data) {
        throw error;
    }

    return data.user.id;
}

export async function getAccount() {
    const supabase = createClient();
    const userId = await getUserId();
    const { data, error } = await supabase.from("accounts").select("*").eq("id", userId).single();

    if (error || !data) {
        throw error;
    }

    return data;
}

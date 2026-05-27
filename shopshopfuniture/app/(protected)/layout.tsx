"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { createClient } from "@/lib/supabase/client";

export default function ProtectedLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const router = useRouter();
  const [isChecking, setIsChecking] = useState(true);

  useEffect(() => {
    const supabase = createClient();

    async function checkAuth() {
      const {
        data: { user },
        error,
      } = await supabase.auth.getUser();

      if (error || !user) {
        router.push("/login");
        return;
      }

      setIsChecking(false);
    }

    checkAuth();
  }, [router]);

  if (isChecking) {
    return <div>Loading...</div>;
  }

  return(
    <div>
      {isChecking ? 
        <div>
          Loading...
        </div> :
        <div>
          {children}
        </div>
      }      
    </div>
  );
}
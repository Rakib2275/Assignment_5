"use client";

import { useEffect, useState } from "react";
import { getCurrentUser } from "@/services/auth.service";

export function useUser() {
  const [user, setUser] = useState<any>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let active = true;

    async function load() {
      try {
        const response = await getCurrentUser();
        if (active) {
          setUser(response.data?.profile ?? null);
        }
      } catch {
        if (active) {
          setUser(null);
        }
      } finally {
        if (active) {
          setLoading(false);
        }
      }
    }

    load();
    return () => {
      active = false;
    };
  }, []);

  return { user, loading };
}

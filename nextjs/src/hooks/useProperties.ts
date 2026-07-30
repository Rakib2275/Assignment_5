"use client";

import { useEffect, useState } from "react";
import { getProperties } from "@/services/property.service";

export function useProperties() {
  const [properties, setProperties] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let active = true;

    async function load() {
      try {
        const response = await getProperties({ limit: 12, page: 1 });
        if (active) {
          setProperties(response.data || []);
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

  return { properties, loading };
}

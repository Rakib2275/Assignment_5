"use client";

import { useState, useEffect } from "react";
import { useAuth } from "@/contexts/AuthContext";
import PropertyCard from "@/components/properties/PropertyCard";
import PropertyFilter from "@/components/properties/PropertyFilter";
import type { Property } from "@/types/index";
import { api } from "@/lib/api";
import { toast } from "sonner";

export default function PropertiesPage() {
  const { user, loading: authLoading } = useAuth();
  const [properties, setProperties] = useState<Property[]>([]);
  const [filteredProperties, setFilteredProperties] = useState<Property[]>([]);
  const [loading, setLoading] = useState(true);
  const [filters, setFilters] = useState({
    location: "",
    propertyType: "",
    maxPrice: "",
  });

  useEffect(() => {
    if (authLoading) return;
    fetchProperties();
  }, [authLoading, user?.role]);

  useEffect(() => {
    applyFilters();
  }, [filters, properties]);

  const fetchProperties = async () => {
    try {
      setLoading(true);
      const endpoint = user?.role?.toUpperCase() === "ADMIN"
        ? "/admin/properties"
        : "/properties";
      const response = await api.get<Property[]>(endpoint);
      setProperties(response.data || []);
    } catch (error) {
      toast.error("Failed to load properties");
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  const applyFilters = () => {
    let result = properties;

    if (filters.location) {
      result = result.filter((p) =>
        p.location.toLowerCase().includes(filters.location.toLowerCase())
      );
    }

    if (filters.propertyType) {
      result = result.filter(
        (p) => p.propertyType?.toLowerCase() === filters.propertyType.toLowerCase()
      );
    }

    if (filters.maxPrice) {
      const maxPrice = parseFloat(filters.maxPrice);
      result = result.filter((p) => p.price <= maxPrice);
    }

    setFilteredProperties(result);
  };

  const handleReset = () => {
    setFilters({
      location: "",
      propertyType: "",
      maxPrice: "",
    });
  };

  return (
    <main className="min-h-screen bg-slate-50">
      <section className="bg-slate-900">
        <div className="mx-auto max-w-7xl px-6 py-16 lg:px-8">
          <h1 className="text-3xl font-bold text-white sm:text-4xl">
            Find Your Perfect Property
          </h1>

          <p className="mt-3 text-slate-300">
            Browse rental properties and find a place that fits your needs.
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-6 py-10 lg:px-8">
        <div className="grid gap-8 lg:grid-cols-4">
          <div className="lg:col-span-1">
            <PropertyFilter
              location={filters.location}
              propertyType={filters.propertyType}
              maxPrice={filters.maxPrice}
              onLocationChange={(value) =>
                setFilters((prev) => ({ ...prev, location: value }))
              }
              onPropertyTypeChange={(value) =>
                setFilters((prev) => ({ ...prev, propertyType: value }))
              }
              onMaxPriceChange={(value) =>
                setFilters((prev) => ({ ...prev, maxPrice: value }))
              }
              onReset={handleReset}
            />
          </div>

          <div className="lg:col-span-3">
            <div className="mb-6 flex items-center justify-between">
              <div>
                <h2 className="text-xl font-bold text-slate-900">
                  Available Properties
                </h2>

                <p className="mt-1 text-sm text-slate-500">
                  {filteredProperties.length} properties found
                </p>
              </div>
            </div>

            {loading ? (
              <div className="grid gap-6 md:grid-cols-2">
                {[1, 2, 3, 4].map((i) => (
                  <div
                    key={i}
                    className="rounded-2xl bg-slate-200 h-96 animate-pulse"
                  />
                ))}
              </div>
            ) : filteredProperties.length > 0 ? (
              <div className="grid gap-6 md:grid-cols-2">
                {filteredProperties.map((property) => (
                  <PropertyCard key={property.id} property={property} />
                ))}
              </div>
            ) : (
              <div className="rounded-2xl bg-white p-12 text-center shadow-sm">
                <h3 className="text-lg font-semibold text-slate-900">
                  No properties found
                </h3>

                <p className="mt-2 text-sm text-slate-500">
                  Try changing your search filters.
                </p>
              </div>
            )}
          </div>
        </div>
      </section>
    </main>
  );
}
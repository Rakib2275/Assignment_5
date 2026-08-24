"use client";

import { useState, useEffect } from "react";
import PropertyCard from "./PropertyCard";
import PropertyFilter from "./PropertyFilter";
import type { Property } from "@/types/index";
import { api } from "@/lib/api";
import { toast } from "sonner";

export default function PropertiesPage() {
  const [properties, setProperties] = useState<Property[]>([]);
  const [filteredProperties, setFilteredProperties] = useState<Property[]>([]);
  const [loading, setLoading] = useState(true);
  const [filters, setFilters] = useState({
    location: "",
    propertyType: "",
    maxPrice: "",
  });

  useEffect(() => {
    fetchProperties();
  }, []);

  useEffect(() => {
    applyFilters();
  }, [filters, properties]);

  const fetchProperties = async () => {
    try {
      setLoading(true);
      const response = await api.get("/properties");
      setProperties(response.data || []);
    } catch (error) {
      toast.error("Failed to load properties");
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
        (p) => p.propertyType.toLowerCase() === filters.propertyType.toLowerCase()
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
    <div className="min-h-screen bg-slate-50 py-8 px-4 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-7xl">
        <h1 className="mb-8 text-4xl font-bold text-slate-900">
          Browse Properties
        </h1>

        <div className="grid gap-8 lg:grid-cols-4">
          {/* Sidebar Filters */}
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

          {/* Properties Grid */}
          <div className="lg:col-span-3">
            {loading ? (
              <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-2">
                {[1, 2, 3, 4, 5, 6].map((i) => (
                  <div
                    key={i}
                    className="rounded-2xl bg-slate-200 h-96 animate-pulse"
                  />
                ))}
              </div>
            ) : filteredProperties.length > 0 ? (
              <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-2">
                {filteredProperties.map((property) => (
                  <PropertyCard key={property.id} property={property} />
                ))}
              </div>
            ) : (
              <div className="rounded-2xl bg-white p-12 text-center shadow-sm">
                <p className="text-lg text-slate-600">
                  No properties found matching your filters.
                </p>
              </div>
            )}

            {filteredProperties.length > 0 && (
              <div className="mt-6 text-center text-sm text-slate-600">
                Showing {filteredProperties.length} of {properties.length} properties
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

import Image from "next/image";
import Link from "next/link";
import { BedDouble, Bath, MapPin } from "lucide-react";
import type { Property } from "@/types/index";

interface PropertyCardProps {
  property: Property;
}

export default function PropertyCard({ property }: PropertyCardProps) {
  return (
    <Link href={`/properties/${property.id}`}>
      <div className="overflow-hidden rounded-2xl bg-white shadow-sm transition hover:-translate-y-1 hover:shadow-lg cursor-pointer">
        <div className="relative h-56 w-full bg-slate-200">
          {property.image ? (
            <Image
              src={property.image}
              alt={property.title}
              fill
              className="object-cover"
            />
          ) : (
            <div className="flex h-full items-center justify-center text-slate-400">
              No Image
            </div>
          )}

          {property.isAvailable && (
            <span className="absolute left-4 top-4 rounded-full bg-green-500 px-3 py-1 text-xs font-semibold text-white">
              Available
            </span>
          )}
        </div>

        <div className="p-5">
          <div className="flex items-start justify-between gap-3">
            <div className="flex-1">
              <h2 className="text-lg font-bold text-slate-900">
                {property.title}
              </h2>

              <div className="mt-2 flex items-center text-sm text-slate-500">
                <MapPin className="mr-1 h-4 w-4" />
                {property.location}
              </div>
            </div>

            <p className="whitespace-nowrap text-lg font-bold text-blue-600">
              ৳{property.price.toLocaleString()}
              <span className="text-xs font-normal text-slate-500">/mo</span>
            </p>
          </div>

          {property.bedrooms || property.bathrooms ? (
            <div className="mt-4 flex gap-4 border-t pt-4">
              {property.bedrooms && (
                <div className="flex items-center gap-2 text-sm text-slate-600">
                  <BedDouble className="h-4 w-4" />
                  {property.bedrooms} bed
                </div>
              )}
              {property.bathrooms && (
                <div className="flex items-center gap-2 text-sm text-slate-600">
                  <Bath className="h-4 w-4" />
                  {property.bathrooms} bath
                </div>
              )}
            </div>
          ) : null}
        </div>
      </div>
    </Link>
  );
}
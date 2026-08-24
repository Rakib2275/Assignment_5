"use client";

interface PropertyFilterProps {
  location: string;
  propertyType: string;
  maxPrice: string;
  onLocationChange: (value: string) => void;
  onPropertyTypeChange: (value: string) => void;
  onMaxPriceChange: (value: string) => void;
  onReset: () => void;
}

export default function PropertyFilter({
  location,
  propertyType,
  maxPrice,
  onLocationChange,
  onPropertyTypeChange,
  onMaxPriceChange,
  onReset,
}: PropertyFilterProps) {
  return (
    <aside className="rounded-2xl bg-white p-6 shadow-sm sticky top-20">
      <h2 className="text-lg font-bold text-slate-900">Filter Properties</h2>

      <div className="mt-6 space-y-5">
        <div>
          <label className="mb-2 block text-sm font-medium text-slate-700">
            Location
          </label>

          <input
            type="text"
            value={location}
            onChange={(e) => onLocationChange(e.target.value)}
            placeholder="e.g. Dhaka"
            className="w-full rounded-lg border border-slate-200 px-4 py-3 outline-none focus:border-blue-500"
          />
        </div>

        <div>
          <label className="mb-2 block text-sm font-medium text-slate-700">
            Property Type
          </label>

          <select
            value={propertyType}
            onChange={(e) => onPropertyTypeChange(e.target.value)}
            className="w-full rounded-lg border border-slate-200 px-4 py-3 outline-none focus:border-blue-500"
          >
            <option value="">All Types</option>
            <option value="APARTMENT">Apartment</option>
            <option value="HOUSE">House</option>
            <option value="STUDIO">Studio</option>
            <option value="CONDO">Condo</option>
          </select>
        </div>

        <div>
          <label className="mb-2 block text-sm font-medium text-slate-700">
            Max Price
          </label>

          <input
            type="number"
            value={maxPrice}
            onChange={(e) => onMaxPriceChange(e.target.value)}
            placeholder="e.g. 50000"
            className="w-full rounded-lg border border-slate-200 px-4 py-3 outline-none focus:border-blue-500"
          />
        </div>

        <button
          onClick={onReset}
          className="w-full rounded-lg border border-slate-200 bg-white px-4 py-3 font-medium text-slate-700 hover:bg-slate-50"
        >
          Reset Filters
        </button>
      </div>
    </aside>
  );
}
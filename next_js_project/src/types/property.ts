export interface Property {
  id: string;
  title: string;
  description: string;
  location: string;
  price: number;
  propertyType: string;
  bedrooms?: number;
  bathrooms?: number;
  image?: string;
  amenities?: string[];
  isAvailable?: boolean;
}
export type Property = {
  id: string;
  title: string;
  description: string;
  location: string;
  price: number;
  bedrooms: number;
  bathrooms: number;
  image?: string;
  category?: {
    id: string;
    name: string;
  };
};

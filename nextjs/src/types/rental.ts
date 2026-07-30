export type RentalRequest = {
  id: string;
  property?: {
    title?: string;
  };
  message?: string;
  status?: string;
};

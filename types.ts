
export type PropertyType = 'Villa' | 'Apartment' | 'Cabin' | 'Penthouse' | 'Beachfront' | 'Heritage Haveli' | 'Bungalow';

export interface Property {
  id: string;
  title: string;
  location: string;
  city: string;
  pricePerNight: number;
  type: PropertyType;
  rating: number;
  reviews: number;
  beds: number;
  baths: number;
  sqft: number;
  imageUrl: string;
  description: string;
  amenities: string[];
}

export interface FilterState {
  search: string;
  city: string;
  propertyType: string;
  minPrice: number;
  maxPrice: number;
}

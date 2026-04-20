export interface Destination {
  id: string;
  name: string;
  location: string;
  description: string;
  image: string;
  cost: number;
  rating: number;
}

export interface Hotel {
  id: string;
  name: string;
  location: string;
  price: number;
  rating: number;
  image: string;
  amenities: string[];
  destinationId: string;
}

export interface Package {
  id: string;
  destinationName: string;
  duration: string;
  cost: number;
  highlights: string[];
  image: string;
}

export type Page = 'home' | 'destinations' | 'hotels' | 'budget' | 'packages' | 'saved' | 'profile';

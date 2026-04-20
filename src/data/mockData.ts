import { Destination, Hotel, Package } from '../types';

export const destinations: Destination[] = [
  ...Array.from({ length: 50 }).map((_, i) => ({
    id: `dest-${i}`,
    name: [
      'Paris', 'Kyoto', 'Santorini', 'Bali', 'Swiss Alps', 'Amalfi Coast', 'Maldives',
      'Reykjavik', 'Marrakesh', 'Cape Town', 'Sedona', 'Kyoto', 'Bora Bora', 'Havana',
      'Barcelona', 'Petra', 'Machu Picchu', 'Venice', 'Prague', 'Dubrovnik'
    ][i % 20] + (i >= 20 ? ` II` : ''),
    location: ['France', 'Japan', 'Greece', 'Indonesia', 'Switzerland', 'Italy', 'Maldives', 'Iceland', 'Morocco', 'South Africa'][i % 10],
    description: 'Experience the magic of this breathtaking location, filled with culture, history, and stunning views.',
    image: `https://picsum.photos/seed/travel-${i}/800/600`,
    cost: 45000 + (i * 1500),
    rating: 4.5 + (Math.random() * 0.5),
  }))
];

export const hotels: Hotel[] = [
  ...Array.from({ length: 100 }).map((_, i) => ({
    id: `hotel-${i}`,
    name: ['Grand Plaza', 'Azure Bay Resort', 'Mountain Peak Lodge', 'Riverside Inn', 'Eco Village'][i % 5] + ` ${i}`,
    location: ['Downtown', 'Beachside', 'Old Town', 'Nature Reserve'][i % 4],
    price: 8000 + (i * 500),
    rating: 4 + (Math.random()),
    image: `https://picsum.photos/seed/hotel-${i}/800/600`,
    amenities: ['WiFi', 'Pool', 'Breakfast', 'Gym', 'Spa'].slice(0, 3 + (i % 3)),
    destinationId: `dest-${i % 50}`
  }))
];

export const packages: Package[] = [
  ...Array.from({ length: 45 }).map((_, i) => ({
    id: `pkg-${i}`,
    destinationName: destinations[i % 50].name,
    duration: `${3 + (i % 7)} Days / ${2 + (i % 7)} Nights`,
    cost: 65000 + (i * 2000),
    highlights: ['City Tour', 'Breakfast Included', 'Private Guide', 'Airport Transfer'].slice(0, 2 + (i % 3)),
    image: `https://picsum.photos/seed/pkg-${i}/800/600`,
  }))
];


import { Property } from './types';

export const PROPERTIES: Property[] = [
  {
    id: '1',
    title: 'The Amber Palace Suite',
    location: 'Amer Road, Jaipur',
    city: 'Jaipur',
    pricePerNight: 45000,
    type: 'Heritage Haveli',
    rating: 4.9,
    reviews: 156,
    beds: 2,
    baths: 2,
    sqft: 2200,
    imageUrl: 'https://images.unsplash.com/photo-1598890777032-bde835ba27c2?auto=format&fit=crop&q=80&w=800',
    description: 'Experience true royalty in this restored 18th-century haveli featuring hand-painted frescoes and a private courtyard.',
    amenities: ['Heritage Walk', 'WiFi', 'Breakfast', 'Royal Bath']
  },
  {
    id: '2',
    title: 'Azure Goa Beach Villa',
    location: 'Candolim, Goa',
    city: 'Goa',
    pricePerNight: 35000,
    type: 'Villa',
    rating: 4.8,
    reviews: 210,
    beds: 3,
    baths: 3,
    sqft: 3200,
    imageUrl: 'https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&q=80&w=800',
    description: 'A contemporary luxury villa just steps away from the Arabian Sea, featuring a private infinity pool and sundeck.',
    amenities: ['Private Pool', 'Beach Access', 'Chef on Call', 'BBQ']
  },
  {
    id: '3',
    title: 'Skyline Sea View Penthouse',
    location: 'Worli, Mumbai',
    city: 'Mumbai',
    pricePerNight: 55000,
    type: 'Penthouse',
    rating: 4.7,
    reviews: 94,
    beds: 3,
    baths: 3,
    sqft: 2800,
    imageUrl: 'https://images.unsplash.com/photo-1626372416494-3d8c60f4f926?auto=format&fit=crop&q=80&w=800',
    description: 'Breathtaking views of the Bandra-Worli Sea Link from this ultra-modern penthouse in the heart of Mumbai.',
    amenities: ['Gym', 'Concierge', 'High Speed WiFi', 'Sky Lounge']
  },
  {
    id: '4',
    title: 'Emerald Plantation Bungalow',
    location: 'Munnar, Kerala',
    city: 'Munnar',
    pricePerNight: 22000,
    type: 'Bungalow',
    rating: 4.9,
    reviews: 128,
    beds: 4,
    baths: 4,
    sqft: 3500,
    imageUrl: 'https://images.unsplash.com/photo-1593693397690-362cb9666fc2?auto=format&fit=crop&q=80&w=800',
    description: 'A colonial-style bungalow nestled amidst rolling tea estates, offering serene views and mountain air.',
    amenities: ['Tea Tour', 'Fireplace', 'Nature Trails', 'Library']
  },
  {
    id: '5',
    title: 'The Himalayan Sanctuary',
    location: 'Tapovan, Rishikesh',
    city: 'Rishikesh',
    pricePerNight: 28000,
    type: 'Villa',
    rating: 4.8,
    reviews: 67,
    beds: 2,
    baths: 2,
    sqft: 1800,
    imageUrl: 'https://images.unsplash.com/photo-1544644181-1484b3fdfc62?auto=format&fit=crop&q=80&w=800',
    description: 'Yoga-inspired luxury villa overlooking the Ganges, perfect for spiritual retreats and peace.',
    amenities: ['Yoga Deck', 'Ganges View', 'Organic Garden', 'Spa']
  },
  {
    id: '6',
    title: 'Tech-Hub Modern Loft',
    location: 'Indiranagar, Bengaluru',
    city: 'Bengaluru',
    pricePerNight: 18000,
    type: 'Apartment',
    rating: 4.6,
    reviews: 142,
    beds: 1,
    baths: 1,
    sqft: 1100,
    imageUrl: 'https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?auto=format&fit=crop&q=80&w=800',
    description: 'Chic, industrial loft located in India\'s silicon valley, surrounded by the best cafes and nightlife.',
    amenities: ['Smart Home', 'Work Station', 'Cafe Nearby', 'Parking']
  }
];

export const PROPERTY_TYPES = ['Heritage Haveli', 'Villa', 'Penthouse', 'Bungalow', 'Apartment'];
export const CITIES = ['Mumbai', 'Goa', 'Jaipur', 'Bengaluru', 'Munnar', 'Rishikesh'];

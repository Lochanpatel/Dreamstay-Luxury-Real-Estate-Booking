
import React from 'react';
import { Property } from '../types';

interface PropertyCardProps {
  property: Property;
  onBook: (id: string) => void;
}

const PropertyCard: React.FC<PropertyCardProps> = ({ property, onBook }) => {
  // Simple Indian Rupee formatting
  const formattedPrice = new Intl.NumberFormat('en-IN', {
    maximumSignificantDigits: 3,
  }).format(property.pricePerNight);

  return (
    <div className="group bg-white rounded-2xl overflow-hidden border border-gray-100 shadow-sm hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1">
      <div className="relative aspect-[4/3] overflow-hidden">
        <img
          src={property.imageUrl}
          alt={property.title}
          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
        />
        <div className="absolute top-4 right-4 bg-white/90 backdrop-blur-md px-3 py-1.5 rounded-full flex items-center gap-1.5 shadow-sm">
          <i className="fas fa-star text-yellow-500 text-xs"></i>
          <span className="text-sm font-bold text-gray-800">{property.rating}</span>
        </div>
        <div className="absolute bottom-4 left-4 bg-indigo-600 text-white px-3 py-1 rounded-lg text-xs font-bold uppercase tracking-wide shadow-md">
          {property.type}
        </div>
      </div>
      
      <div className="p-5">
        <div className="flex justify-between items-start mb-2">
          <h3 className="text-lg font-bold text-gray-900 group-hover:text-indigo-600 transition-colors">
            {property.title}
          </h3>
          <p className="text-indigo-600 font-bold text-xl">
            ₹{formattedPrice}<span className="text-xs text-gray-400 font-medium">/night</span>
          </p>
        </div>
        
        <p className="text-gray-500 text-sm mb-4 flex items-center gap-1">
          <i className="fas fa-location-dot text-indigo-400"></i> {property.location}
        </p>
        
        <div className="flex items-center gap-4 py-4 border-t border-gray-100">
          <div className="flex items-center gap-1.5 text-gray-600 text-sm">
            <i className="fas fa-bed text-indigo-400"></i>
            <span>{property.beds} Beds</span>
          </div>
          <div className="flex items-center gap-1.5 text-gray-600 text-sm">
            <i className="fas fa-bath text-indigo-400"></i>
            <span>{property.baths} Baths</span>
          </div>
          <div className="flex items-center gap-1.5 text-gray-600 text-sm">
            <i className="fas fa-ruler-combined text-indigo-400"></i>
            <span>{property.sqft} sqft</span>
          </div>
        </div>

        <button 
          onClick={() => onBook(property.id)}
          className="w-full mt-4 bg-gray-900 text-white py-3 rounded-xl font-bold hover:bg-indigo-600 transition-colors shadow-sm active:scale-95"
        >
          Book Your Stay
        </button>
      </div>
    </div>
  );
};

export default PropertyCard;

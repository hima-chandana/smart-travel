import { MapPin, Search, Calendar, DollarSign, ArrowRight, Star } from 'lucide-react';
import { motion } from 'motion/react';
import { destinations, hotels } from '../data/mockData';

import { Page } from '../types';

export default function Home({ 
  onPlanTrip, 
  onNavigate, 
  onBook 
}: { 
  onPlanTrip: () => void; 
  onNavigate?: (page: Page) => void; 
  onBook?: (item: any) => void; 
}) {
  const featuredDestinations = destinations.slice(0, 3);
  const featuredHotels = hotels.slice(0, 2);

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 gap-6">
        {/* Hero Card */}
        <div className="card bg-slate-900 border-none relative h-[320px] p-10 flex flex-col justify-center text-white overflow-hidden group">
          <img 
            src="https://images.unsplash.com/photo-1476514525535-07fb3b4ae5f1?auto=format&fit=crop&q=80&w=1200" 
            alt="Dolomites" 
            className="absolute inset-0 w-full h-full object-cover opacity-50 group-hover:scale-105 transition-transform duration-1000"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-primary-600/80 to-primary-900/40" />
          
          <div className="relative z-10 max-w-lg">
            <h1 className="text-4xl font-bold mb-4 leading-tight">The Dolomites are calling.</h1>
            <p className="text-slate-100/80 mb-8 max-w-md">Experience the raw beauty of the Italian Alps this autumn with our curated luxury packages.</p>
            <button 
              onClick={onPlanTrip}
              className="bg-white text-primary-700 px-6 py-3 rounded-lg font-bold text-sm shadow-xl active:scale-95 transition-all"
            >
              Plan Your Trip
            </button>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Featured Destinations */}
        <div className="lg:col-span-2 card p-6">
          <div className="flex justify-between items-center mb-6">
            <h3 className="text-lg font-bold text-slate-900">Featured Destinations</h3>
            <span 
              className="text-primary-500 font-bold text-sm cursor-pointer hover:underline"
              onClick={() => onNavigate?.('destinations')}
            >
              View All (42)
            </span>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            {featuredDestinations.map(dest => (
              <div key={dest.id} className="group border border-slate-100 rounded-xl overflow-hidden hover:border-primary-100 transition-all cursor-pointer">
                <div className="h-24 bg-slate-100 overflow-hidden">
                  <img src={dest.image} alt={dest.name} className="w-full h-full object-cover group-hover:scale-110 transition-transform" />
                </div>
                <div className="p-3">
                  <div className="text-sm font-bold truncate">{dest.name}</div>
                  <div className="flex items-center gap-1 mt-1 text-amber-500">
                    <Star size={10} fill="currentColor" />
                    <span className="text-[10px] font-bold">4.9 <span className="text-slate-400">(120)</span></span>
                  </div>
                  <div className="text-xs font-bold text-primary-500 mt-2">₹{dest.cost / 2}/wk</div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Hotels Nearby */}
        <div className="card p-6 flex flex-col">
          <h3 className="text-lg font-bold text-slate-900 mb-6">Hotels Nearby</h3>
          <div className="space-y-4">
            {featuredHotels.map(hotel => (
              <div key={hotel.id} className="flex gap-4 items-center group">
                <div className="w-14 h-14 bg-slate-100 rounded-lg overflow-hidden shrink-0">
                  <img src={hotel.image} alt={hotel.name} className="w-full h-full object-cover" />
                </div>
                <div className="flex-1 min-w-0">
                  <div className="text-sm font-bold text-slate-900 truncate">{hotel.name}</div>
                  <div className="text-[10px] text-slate-400 font-medium truncate">{hotel.location} • ⭐ 5.0</div>
                  <div className="text-xs font-bold text-success-600 mt-0.5">₹{hotel.price}/night</div>
                </div>
                <button 
                  className="btn-ghost !p-2 !h-9 text-xs"
                  onClick={() => onBook?.(hotel)}
                >
                  Book
                </button>
              </div>
            ))}
          </div>
          
          <div className="mt-8 pt-4 border-t border-slate-50">
            <div className="text-xs font-bold text-slate-900">Package Highlight</div>
            <div className="flex justify-between items-center mt-1">
              <span className="text-[11px] text-slate-500">Spiritual Awakening (5D/4N)</span>
              <span className="badge">Best Value</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

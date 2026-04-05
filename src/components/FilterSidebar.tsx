import React from 'react';
import { Calendar, MapPin, Tag, DollarSign, X } from 'lucide-react';
import { CATEGORIES, CITIES } from '../constants';
import { cn } from '../lib/utils';

interface FilterSidebarProps {
  selectedCategory: string;
  setSelectedCategory: (category: string) => void;
  selectedCity: string;
  setSelectedCity: (city: string) => void;
  priceRange: [number, number];
  setPriceRange: (range: [number, number]) => void;
  className?: string;
}

export const FilterSidebar: React.FC<FilterSidebarProps> = ({
  selectedCategory,
  setSelectedCategory,
  selectedCity,
  setSelectedCity,
  priceRange,
  setPriceRange,
  className,
}) => {
  return (
    <aside className={cn("w-full md:w-64 space-y-8", className)}>
      <div className="flex items-center justify-between md:hidden">
        <h3 className="font-display font-bold text-lg">Filters</h3>
        <button className="p-2 text-slate-400 hover:text-slate-900">
          <X className="w-5 h-5" />
        </button>
      </div>

      <div className="space-y-4">
        <div className="flex items-center gap-2 text-sm font-bold text-slate-900 uppercase tracking-widest">
          <Calendar className="w-4 h-4 text-primary" />
          <span>Date Range</span>
        </div>
        <div className="grid grid-cols-2 gap-2">
          <button className="px-3 py-2 bg-white border border-slate-200 rounded-lg text-xs font-medium hover:border-primary transition-all">
            Today
          </button>
          <button className="px-3 py-2 bg-white border border-slate-200 rounded-lg text-xs font-medium hover:border-primary transition-all">
            This Week
          </button>
          <button className="px-3 py-2 bg-white border border-slate-200 rounded-lg text-xs font-medium hover:border-primary transition-all">
            This Month
          </button>
          <button className="px-3 py-2 bg-white border border-slate-200 rounded-lg text-xs font-medium hover:border-primary transition-all">
            Pick Date
          </button>
        </div>
      </div>

      <div className="space-y-4">
        <div className="flex items-center gap-2 text-sm font-bold text-slate-900 uppercase tracking-widest">
          <MapPin className="w-4 h-4 text-primary" />
          <span>City</span>
        </div>
        <div className="flex flex-wrap gap-2">
          {CITIES.map((city) => (
            <button
              key={city}
              onClick={() => setSelectedCity(city)}
              className={cn(
                "px-3 py-1.5 rounded-full text-xs font-medium transition-all",
                selectedCity === city
                  ? "bg-primary text-white shadow-md shadow-primary/20"
                  : "bg-white border border-slate-200 text-slate-600 hover:border-primary"
              )}
            >
              {city}
            </button>
          ))}
        </div>
      </div>

      <div className="space-y-4">
        <div className="flex items-center gap-2 text-sm font-bold text-slate-900 uppercase tracking-widest">
          <DollarSign className="w-4 h-4 text-primary" />
          <span>Price Range</span>
        </div>
        <div className="space-y-4 px-2">
          <input
            type="range"
            min="0"
            max="2000"
            step="50"
            value={priceRange[1]}
            onChange={(e) => setPriceRange([0, parseInt(e.target.value)])}
            className="w-full h-1.5 bg-slate-200 rounded-lg appearance-none cursor-pointer accent-primary"
          />
          <div className="flex items-center justify-between text-xs font-bold text-slate-900">
            <span>R0</span>
            <span>R{priceRange[1]}+</span>
          </div>
        </div>
      </div>

      <div className="space-y-4">
        <div className="flex items-center gap-2 text-sm font-bold text-slate-900 uppercase tracking-widest">
          <Tag className="w-4 h-4 text-primary" />
          <span>Category</span>
        </div>
        <div className="space-y-2">
          {CATEGORIES.map((category) => (
            <button
              key={category}
              onClick={() => setSelectedCategory(category)}
              className={cn(
                "w-full flex items-center justify-between px-3 py-2 rounded-lg text-xs font-medium transition-all",
                selectedCategory === category
                  ? "bg-primary/5 text-primary border-l-4 border-primary"
                  : "text-slate-600 hover:bg-slate-50"
              )}
            >
              <span>{category}</span>
              <span className="text-[10px] text-slate-400 font-bold">12</span>
            </button>
          ))}
        </div>
      </div>
    </aside>
  );
};

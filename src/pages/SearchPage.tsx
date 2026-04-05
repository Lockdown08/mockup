import React from 'react';
import { Search as SearchIcon, Filter, History } from 'lucide-react';

export const SearchPage: React.FC = () => {
  return (
    <div className="max-w-7xl mx-auto px-6 py-8 pb-32">
      <div className="flex flex-col gap-8">
        <div>
          <h1 className="text-4xl font-display font-black text-white uppercase tracking-tighter italic mb-2">Search</h1>
          <p className="text-white/40 font-bold uppercase tracking-widest text-[10px]">Find your next experience</p>
        </div>

        <div className="relative">
          <SearchIcon className="absolute left-6 top-1/2 -translate-y-1/2 w-5 h-5 text-white/20" />
          <input
            type="text"
            placeholder="Search events, artists, venues..."
            className="w-full pl-16 pr-6 py-6 bg-surface border border-white/5 rounded-[2rem] text-white font-bold placeholder:text-white/10 focus:ring-2 focus:ring-primary/20 outline-none transition-all"
          />
          <button className="absolute right-4 top-1/2 -translate-y-1/2 p-3 bg-primary text-background rounded-2xl">
            <Filter className="w-5 h-5" />
          </button>
        </div>

        <div className="space-y-6">
          <div className="flex items-center justify-between">
            <h3 className="text-xs font-black text-white/20 uppercase tracking-widest">Recent Searches</h3>
            <button className="text-[10px] font-black text-primary uppercase tracking-widest">Clear All</button>
          </div>
          <div className="flex flex-wrap gap-3">
            {['Jazz Festival', 'Cape Town', 'Amapiano Night', 'Comedy Show'].map((term) => (
              <button key={term} className="flex items-center gap-2 px-4 py-2 bg-white/5 border border-white/5 rounded-full text-xs font-bold text-white hover:bg-white/10 transition-all">
                <History className="w-3 h-3 text-white/20" />
                {term}
              </button>
            ))}
          </div>
        </div>

        <div className="space-y-6">
          <h3 className="text-xs font-black text-white/20 uppercase tracking-widest">Popular Categories</h3>
          <div className="grid grid-cols-2 gap-4">
            {['Music', 'Sports', 'Arts', 'Food'].map((cat) => (
              <button key={cat} className="h-32 bg-surface border border-white/5 rounded-[2rem] flex flex-col items-center justify-center gap-2 hover:border-primary/50 transition-all group">
                <span className="text-lg font-display font-black text-white uppercase tracking-tighter italic group-hover:text-primary transition-colors">{cat}</span>
              </button>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

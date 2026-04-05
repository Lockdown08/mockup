import React, { useState, useMemo } from 'react';
import { EventCard } from '../components/EventCard';
import { MOCK_EVENTS } from '../constants';
import { Search, Ticket, ChevronRight, Star } from 'lucide-react';

export const BrowsePage: React.FC = () => {
  const [searchQuery, setSearchQuery] = useState('');

  const filteredEvents = useMemo(() => {
    return MOCK_EVENTS.filter((event) => {
      const matchesSearch = event.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          event.venue.toLowerCase().includes(searchQuery.toLowerCase());
      return matchesSearch;
    });
  }, [searchQuery]);

  return (
    <div className="pb-20">
      {/* Hero Section - Mobile App Style */}
      <div className="relative h-[85vh] w-full overflow-hidden">
        <img
          src="https://images.unsplash.com/photo-1551290464-67390e63390d?q=80&w=1000&auto=format&fit=crop"
          alt="The World Finals 2026"
          className="w-full h-full object-cover"
          referrerPolicy="no-referrer"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-background via-background/20 to-transparent" />
        
        <div className="absolute inset-x-0 bottom-0 px-8 pb-16 flex flex-col items-center text-center">
          <div className="flex items-center gap-2 px-4 py-1.5 bg-white/10 backdrop-blur-md border border-secondary/30 rounded-full mb-6">
            <Star className="w-3 h-3 text-secondary fill-secondary" />
            <span className="text-[10px] font-black text-secondary uppercase tracking-[0.2em]">Limited Exclusive</span>
          </div>

          <h1 className="text-5xl font-display font-black text-white leading-[0.9] uppercase tracking-tighter mb-4">
            The World <br />
            <span className="text-primary italic">Finals</span> 2026
          </h1>

          <p className="text-sm text-white/60 font-medium leading-relaxed max-w-[280px] mb-10">
            Experience history in the making. Secure your premium hospitality passes for the most anticipated match of the decade.
          </p>

          <div className="flex flex-col w-full gap-4">
            <button className="w-full py-5 bg-primary text-background font-black text-sm uppercase tracking-widest rounded-2xl flex items-center justify-center gap-3 kinetic-curator shadow-2xl shadow-primary/20">
              <Ticket className="w-5 h-5" />
              Get Tickets
            </button>
            <button className="w-full py-5 bg-accent/50 backdrop-blur-md border border-white/10 text-white font-black text-sm uppercase tracking-widest rounded-2xl kinetic-curator">
              View Details
            </button>
          </div>
        </div>
      </div>

      {/* Search Bar */}
      <div className="px-6 -mt-6 relative z-10">
        <div className="relative">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-white/40" />
          <input
            type="text"
            placeholder="Search events, artists..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full pl-12 pr-4 py-5 bg-surface border border-white/5 rounded-2xl text-sm text-white placeholder:text-white/20 focus:ring-2 focus:ring-primary/20 transition-all shadow-2xl"
          />
        </div>
      </div>

      {/* Event List */}
      <div className="px-6 pt-12 space-y-10">
        <div className="flex items-center justify-between">
          <h2 className="text-xl font-display font-black uppercase tracking-tighter">Upcoming Events</h2>
          <button className="text-primary text-[10px] font-black uppercase tracking-widest flex items-center gap-1">
            See All <ChevronRight className="w-3 h-3" />
          </button>
        </div>

        <div className="grid grid-cols-1 gap-8">
          {filteredEvents.map((event) => (
            <EventCard key={event.id} event={event} />
          ))}
        </div>
      </div>
    </div>
  );
};

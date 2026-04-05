import React from 'react';
import { Link } from 'react-router-dom';
import { Calendar, MapPin, TrendingUp, Heart, Star } from 'lucide-react';
import { Event } from '../types';
import { cn } from '../lib/utils';

interface EventCardProps {
  event: Event;
  className?: string;
}

export const EventCard: React.FC<EventCardProps> = ({ event, className }) => {
  return (
    <div className={cn("group relative bg-surface rounded-[2.5rem] overflow-hidden border border-white/5 kinetic-curator", className)}>
      <Link to={`/event/${event.id}`} className="block aspect-[16/10] overflow-hidden relative">
        <img
          src={event.image}
          alt={event.title}
          className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
          referrerPolicy="no-referrer"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-surface via-transparent to-transparent" />
        
        {event.trending && (
          <div className="absolute top-6 left-6 px-3 py-1 bg-primary text-background text-[10px] font-black rounded-full flex items-center gap-1 shadow-2xl uppercase tracking-widest">
            <TrendingUp className="w-3 h-3" />
            <span>Trending</span>
          </div>
        )}
        
        <button className="absolute top-6 right-6 p-3 bg-black/40 backdrop-blur-md rounded-2xl text-white hover:text-primary transition-all">
          <Heart className="w-5 h-5" />
        </button>
      </Link>

      <div className="p-8 -mt-4 relative z-10">
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-2 text-[10px] font-black text-primary uppercase tracking-[0.2em]">
            <span>{event.category}</span>
            <span className="w-1 h-1 bg-white/20 rounded-full" />
            <span>{event.city}</span>
          </div>
          <div className="flex items-center gap-1 text-[10px] font-bold text-secondary">
            <Star className="w-3 h-3 fill-secondary" />
            <span>4.8</span>
          </div>
        </div>

        <Link to={`/event/${event.id}`}>
          <h3 className="font-display font-black text-2xl text-white mb-4 leading-tight tracking-tighter group-hover:text-primary transition-colors">
            {event.title}
          </h3>
        </Link>

        <div className="flex items-center gap-6 mb-8">
          <div className="flex items-center gap-2 text-xs font-medium text-white/40">
            <Calendar className="w-4 h-4 text-primary" />
            <span>{new Date(event.date).toLocaleDateString('en-ZA', { day: 'numeric', month: 'short' })}</span>
          </div>
          <div className="flex items-center gap-2 text-xs font-medium text-white/40">
            <MapPin className="w-4 h-4 text-primary" />
            <span className="line-clamp-1">{event.venue}</span>
          </div>
        </div>

        <div className="flex items-center justify-between pt-6 border-t border-white/5">
          <div className="flex flex-col">
            <span className="text-[10px] text-white/20 font-black uppercase tracking-widest">Price</span>
            <span className="font-display font-black text-2xl text-white tracking-tighter">R{event.price}</span>
          </div>
          <Link
            to={`/event/${event.id}`}
            className="px-8 py-4 bg-accent text-white text-xs font-black uppercase tracking-widest rounded-2xl hover:bg-primary hover:text-background transition-all"
          >
            Book Now
          </Link>
        </div>
      </div>
    </div>
  );
};


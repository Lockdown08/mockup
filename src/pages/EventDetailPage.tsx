import React from 'react';
import { useParams, Link } from 'react-router-dom';
import { Calendar, MapPin, Share2, Heart, Info, Star, ChevronRight, Clock, ShieldCheck } from 'lucide-react';
import { MOCK_EVENTS } from '../constants';
import { EventCard } from '../components/EventCard';

export const EventDetailPage: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const event = MOCK_EVENTS.find((e) => e.id === id);

  if (!event) {
    return (
      <div className="max-w-7xl mx-auto px-6 py-24 text-center">
        <h2 className="text-2xl font-black text-white">Event not found</h2>
        <Link to="/" className="text-primary font-black mt-4 inline-block hover:underline uppercase tracking-widest text-xs">
          Back to Browse
        </Link>
      </div>
    );
  }

  return (
    <div className="bg-background pb-32">
      {/* Hero Section */}
      <div className="relative h-[60vh] overflow-hidden">
        <img
          src={event.image}
          alt={event.title}
          className="w-full h-full object-cover"
          referrerPolicy="no-referrer"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-background via-background/20 to-transparent" />
        
        <div className="absolute top-6 left-6 right-6 flex justify-between items-center z-20">
          <Link to="/" className="p-3 bg-black/40 backdrop-blur-md rounded-2xl text-white">
            <ChevronRight className="w-6 h-6 rotate-180" />
          </Link>
          <div className="flex gap-2">
            <button className="p-3 bg-black/40 backdrop-blur-md rounded-2xl text-white">
              <Share2 className="w-5 h-5" />
            </button>
            <button className="p-3 bg-black/40 backdrop-blur-md rounded-2xl text-white">
              <Heart className="w-5 h-5" />
            </button>
          </div>
        </div>
      </div>

      <div className="px-6 -mt-20 relative z-10">
        <div className="flex items-center gap-2 mb-4">
          <span className="px-3 py-1 bg-primary text-background text-[10px] font-black rounded-full tracking-widest uppercase">
            {event.category}
          </span>
          <div className="flex items-center gap-1 text-secondary text-[10px] font-black bg-white/5 backdrop-blur-md px-2 py-1 rounded-full border border-white/5">
            <Star className="w-3 h-3 fill-secondary" />
            <span>4.9 (2.4k reviews)</span>
          </div>
        </div>

        <h1 className="text-4xl font-display font-black text-white mb-8 leading-tight tracking-tighter uppercase italic">
          {event.title}
        </h1>

        <div className="grid grid-cols-1 gap-6 mb-12">
          <div className="flex items-center gap-4 p-4 bg-surface rounded-3xl border border-white/5">
            <div className="w-12 h-12 bg-primary/10 rounded-2xl flex items-center justify-center text-primary">
              <Calendar className="w-6 h-6" />
            </div>
            <div>
              <p className="text-[10px] text-white/20 font-black uppercase tracking-widest">Date</p>
              <p className="text-sm font-bold text-white">
                {new Date(event.date).toLocaleDateString('en-ZA', { day: 'numeric', month: 'long', year: 'numeric' })}
              </p>
            </div>
          </div>
          <div className="flex items-center gap-4 p-4 bg-surface rounded-3xl border border-white/5">
            <div className="w-12 h-12 bg-primary/10 rounded-2xl flex items-center justify-center text-primary">
              <Clock className="w-6 h-6" />
            </div>
            <div>
              <p className="text-[10px] text-white/20 font-black uppercase tracking-widest">Time</p>
              <p className="text-sm font-bold text-white">{event.time}</p>
            </div>
          </div>
          <div className="flex items-center gap-4 p-4 bg-surface rounded-3xl border border-white/5">
            <div className="w-12 h-12 bg-primary/10 rounded-2xl flex items-center justify-center text-primary">
              <MapPin className="w-6 h-6" />
            </div>
            <div>
              <p className="text-[10px] text-white/20 font-black uppercase tracking-widest">Venue</p>
              <p className="text-sm font-bold text-white line-clamp-1">{event.venue}, {event.city}</p>
            </div>
          </div>
        </div>

        <section className="mb-12">
          <h2 className="text-xl font-display font-black text-white mb-6 uppercase tracking-tighter flex items-center gap-3 italic">
            <Info className="w-5 h-5 text-primary" />
            The Experience
          </h2>
          <p className="text-sm text-white/60 leading-relaxed font-medium">
            {event.description}
          </p>
        </section>

        <section className="mb-12">
          <h2 className="text-xl font-display font-black text-white mb-6 uppercase tracking-tighter italic">Venue Guide</h2>
          <div className="bg-surface h-64 rounded-[2.5rem] overflow-hidden relative border border-white/5">
            <div className="absolute inset-0 flex items-center justify-center text-white/10 text-xs font-black uppercase tracking-[0.2em]">
              Map View
            </div>
            <div className="absolute bottom-4 left-4 right-4 glass p-4 rounded-2xl flex items-center justify-between">
              <div>
                <h4 className="font-black text-white text-sm uppercase tracking-tighter italic">{event.venue}</h4>
                <p className="text-[10px] text-white/40 font-bold uppercase tracking-widest">{event.city}</p>
              </div>
              <button className="px-4 py-2 bg-primary text-background text-[10px] font-black rounded-xl uppercase tracking-widest">
                Guide
              </button>
            </div>
          </div>
        </section>

        <div className="fixed bottom-24 left-6 right-6 z-40">
          <div className="glass p-6 rounded-[2.5rem] border border-white/10 shadow-2xl flex items-center justify-between">
            <div>
              <p className="text-[10px] text-white/40 font-black uppercase tracking-widest">Tickets from</p>
              <p className="text-2xl font-display font-black text-white tracking-tighter">R{event.price}</p>
            </div>
            <Link
              to={`/event/${event.id}/select-seats`}
              className="px-8 py-4 bg-primary text-background font-black text-xs uppercase tracking-widest rounded-2xl shadow-2xl shadow-primary/20 flex items-center gap-2"
            >
              <span>Book</span>
              <ChevronRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
};


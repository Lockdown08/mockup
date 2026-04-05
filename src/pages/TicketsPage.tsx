import React from 'react';
import { Ticket, Calendar, MapPin, QrCode, ChevronRight } from 'lucide-react';

export const TicketsPage: React.FC = () => {
  const tickets = [
    {
      id: 'SAP-2026-8842',
      title: 'The South African Pulse Festival',
      date: '2026-05-15',
      venue: 'Cape Town Stadium',
      seats: '2 x Main Floor',
      status: 'Upcoming',
      image: 'https://picsum.photos/seed/pulse/400/200',
    },
    {
      id: 'SAP-2026-9912',
      title: 'Jazz on the Rocks',
      date: '2026-06-20',
      venue: 'Tietiesbaai',
      seats: '1 x VIP Access',
      status: 'Upcoming',
      image: 'https://picsum.photos/seed/jazz/400/200',
    },
  ];

  return (
    <div className="max-w-7xl mx-auto px-6 py-8 pb-32">
      <div className="flex flex-col gap-8">
        <div>
          <h1 className="text-4xl font-display font-black text-white uppercase tracking-tighter italic mb-2">Tickets</h1>
          <p className="text-white/40 font-bold uppercase tracking-widest text-[10px]">Your upcoming experiences</p>
        </div>

        <div className="flex gap-4 p-1 bg-surface border border-white/5 rounded-2xl">
          <button className="flex-1 py-3 bg-primary text-background font-black text-[10px] uppercase tracking-widest rounded-xl">Upcoming</button>
          <button className="flex-1 py-3 text-white/20 font-black text-[10px] uppercase tracking-widest rounded-xl">Past</button>
        </div>

        <div className="space-y-6">
          {tickets.map((ticket) => (
            <div key={ticket.id} className="bg-surface border border-white/5 rounded-[2.5rem] overflow-hidden group hover:border-primary/50 transition-all">
              <div className="relative h-32">
                <img src={ticket.image} alt={ticket.title} className="w-full h-full object-cover opacity-50 group-hover:opacity-70 transition-opacity" referrerPolicy="no-referrer" />
                <div className="absolute inset-0 bg-gradient-to-t from-surface to-transparent" />
                <div className="absolute top-4 right-4 px-3 py-1 bg-tertiary text-background text-[10px] font-black uppercase tracking-widest rounded-full">
                  {ticket.status}
                </div>
              </div>
              <div className="p-8 -mt-8 relative z-10 space-y-6">
                <div>
                  <h3 className="text-xl font-display font-black text-white uppercase tracking-tighter italic mb-2">{ticket.title}</h3>
                  <div className="flex items-center gap-4 text-[10px] text-white/40 font-bold uppercase tracking-widest">
                    <div className="flex items-center gap-1.5">
                      <Calendar className="w-3 h-3" />
                      {new Date(ticket.date).toLocaleDateString('en-ZA', { day: 'numeric', month: 'short' })}
                    </div>
                    <div className="flex items-center gap-1.5">
                      <MapPin className="w-3 h-3" />
                      {ticket.venue}
                    </div>
                  </div>
                </div>

                <div className="flex items-center justify-between p-4 bg-white/5 rounded-2xl border border-white/5">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 bg-primary/10 rounded-xl flex items-center justify-center text-primary">
                      <QrCode className="w-6 h-6" />
                    </div>
                    <div>
                      <p className="text-xs font-bold text-white">{ticket.seats}</p>
                      <p className="text-[10px] text-white/20 font-black uppercase tracking-widest">{ticket.id}</p>
                    </div>
                  </div>
                  <ChevronRight className="w-5 h-5 text-white/20" />
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="p-8 bg-primary/5 border border-primary/10 rounded-[2.5rem] text-center space-y-4">
          <Ticket className="w-12 h-12 text-primary mx-auto opacity-20" />
          <p className="text-xs text-white/40 font-medium leading-relaxed">
            Looking for more? Explore upcoming events and secure your next experience.
          </p>
          <button className="text-xs font-black text-primary uppercase tracking-widest">Browse Events</button>
        </div>
      </div>
    </div>
  );
};

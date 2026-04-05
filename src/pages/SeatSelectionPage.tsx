import React, { useState } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { MOCK_EVENTS } from '../constants';
import { SeatMap } from '../components/SeatMap';
import { ShoppingCart, ChevronLeft, Trash2, ShieldCheck, Ticket } from 'lucide-react';
import { CartItem } from '../types';

export const SeatSelectionPage: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const event = MOCK_EVENTS.find((e) => e.id === id);
  const [selectedSeats, setSelectedSeats] = useState<CartItem[]>([]);

  if (!event) return null;

  const handleSeatSelect = (seat: any) => {
    const existing = selectedSeats.find((s) => s.id === seat.id);
    if (existing) {
      setSelectedSeats(selectedSeats.filter((s) => s.id !== seat.id));
    } else {
      setSelectedSeats([
        ...selectedSeats,
        {
          id: seat.id,
          eventId: event.id,
          eventTitle: event.title,
          section: 'Main Floor',
          row: seat.row,
          seat: seat.number,
          price: seat.price,
        },
      ]);
    }
  };

  const totalPrice = selectedSeats.reduce((sum, seat) => sum + seat.price, 0);

  return (
    <div className="max-w-7xl mx-auto px-6 py-8 pb-32">
      <div className="flex items-center justify-between mb-8">
        <div className="flex items-center gap-4">
          <Link
            to={`/event/${event.id}`}
            className="p-3 bg-surface border border-white/5 rounded-2xl text-white hover:text-primary transition-all"
          >
            <ChevronLeft className="w-5 h-5" />
          </Link>
          <div>
            <h1 className="text-xl font-display font-black text-white uppercase tracking-tighter italic">{event.title}</h1>
            <p className="text-[10px] text-white/40 font-bold uppercase tracking-widest">{event.venue} • {new Date(event.date).toLocaleDateString('en-ZA', { day: 'numeric', month: 'short' })}</p>
          </div>
        </div>
        <div className="flex items-center gap-2 px-3 py-1.5 bg-tertiary/10 text-tertiary text-[10px] font-black rounded-full border border-tertiary/20 uppercase tracking-widest">
          <ShieldCheck className="w-4 h-4" />
          <span>Secure</span>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
        <div className="lg:col-span-2 space-y-8">
          <SeatMap
            onSeatSelect={handleSeatSelect}
            selectedSeats={selectedSeats.map((s) => s.id)}
          />

          <div className="p-8 bg-surface rounded-[2.5rem] border border-white/5">
            <h3 className="font-display font-black text-lg text-white mb-6 uppercase tracking-tighter italic">Seating Information</h3>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-8">
              <div className="space-y-1">
                <span className="text-[10px] text-white/20 font-black uppercase tracking-widest">Section</span>
                <p className="text-sm font-bold text-white">Main Floor</p>
              </div>
              <div className="space-y-1">
                <span className="text-[10px] text-white/20 font-black uppercase tracking-widest">Accessibility</span>
                <p className="text-sm font-bold text-white">Wheelchair access</p>
              </div>
              <div className="space-y-1">
                <span className="text-[10px] text-white/20 font-black uppercase tracking-widest">Restrictions</span>
                <p className="text-sm font-bold text-white">No outside food</p>
              </div>
            </div>
          </div>
        </div>

        <aside className="space-y-8">
          <div className="glass p-8 rounded-[2.5rem] border border-white/10 shadow-2xl">
            <div className="flex items-center gap-3 mb-8">
              <ShoppingCart className="w-6 h-6 text-primary" />
              <h2 className="text-xl font-display font-black text-white uppercase tracking-tighter italic">Selection</h2>
            </div>

            {selectedSeats.length > 0 ? (
              <div className="space-y-8">
                <div className="max-h-[300px] overflow-y-auto space-y-4 pr-2 custom-scrollbar">
                  {selectedSeats.map((seat) => (
                    <div key={seat.id} className="flex items-center justify-between p-4 bg-white/5 rounded-2xl border border-white/5 group">
                      <div className="flex items-center gap-3">
                        <div className="w-10 h-10 bg-primary/10 rounded-xl flex items-center justify-center text-primary">
                          <Ticket className="w-5 h-5" />
                        </div>
                        <div>
                          <p className="text-sm font-bold text-white">Seat {seat.id}</p>
                          <p className="text-[10px] text-white/20 font-black uppercase tracking-widest">Row {seat.row}</p>
                        </div>
                      </div>
                      <div className="flex items-center gap-4">
                        <span className="text-sm font-bold text-white">R{seat.price}</span>
                        <button
                          onClick={() => handleSeatSelect(seat)}
                          className="p-2 text-white/20 hover:text-primary transition-all"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    </div>
                  ))}
                </div>

                <div className="pt-8 border-t border-white/5 space-y-4">
                  <div className="flex items-center justify-between text-xs font-medium text-white/40">
                    <span>Subtotal</span>
                    <span className="text-white">R{totalPrice}</span>
                  </div>
                  <div className="flex items-center justify-between text-xs font-medium text-white/40">
                    <span>Service Fee</span>
                    <span className="text-white">R{(totalPrice * 0.1).toFixed(0)}</span>
                  </div>
                  <div className="flex items-center justify-between pt-6 border-t border-white/5">
                    <span className="text-lg font-display font-black text-white uppercase tracking-tighter">Total</span>
                    <span className="text-2xl font-display font-black text-primary tracking-tighter">R{(totalPrice * 1.1).toFixed(0)}</span>
                  </div>
                  <button
                    onClick={() => navigate('/checkout')}
                    className="w-full py-5 bg-primary text-background font-black text-sm uppercase tracking-widest rounded-2xl hover:bg-primary/90 transition-all shadow-2xl shadow-primary/20"
                  >
                    Checkout
                  </button>
                </div>
              </div>
            ) : (
              <div className="py-12 text-center space-y-4">
                <div className="w-16 h-16 bg-white/5 rounded-full flex items-center justify-center mx-auto">
                  <Ticket className="w-8 h-8 text-white/10" />
                </div>
                <p className="text-xs text-white/20 font-black uppercase tracking-widest">Select seats to continue</p>
              </div>
            )}
          </div>

          <div className="p-8 bg-surface rounded-[2.5rem] border border-white/5">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-10 h-10 bg-white/5 rounded-xl flex items-center justify-center">
                <ShieldCheck className="w-6 h-6 text-tertiary" />
              </div>
              <h4 className="font-black text-white uppercase tracking-tighter italic">Pulse Protection</h4>
            </div>
            <p className="text-xs text-white/40 leading-relaxed font-medium">
              Your tickets are 100% guaranteed. If the event is cancelled, you'll receive a full refund automatically.
            </p>
          </div>
        </aside>
      </div>
    </div>
  );
};

import React, { useState } from 'react';
import { cn } from '../lib/utils';

interface Seat {
  id: string;
  row: string;
  number: string;
  price: number;
  status: 'available' | 'reserved' | 'selected';
}

interface SeatMapProps {
  onSeatSelect: (seat: Seat) => void;
  selectedSeats: string[];
}

export const SeatMap: React.FC<SeatMapProps> = ({ onSeatSelect, selectedSeats }) => {
  const rows = ['A', 'B', 'C', 'D', 'E', 'F', 'G', 'H'];
  const seatsPerRow = 12;

  const generateSeats = (): Seat[] => {
    const seats: Seat[] = [];
    rows.forEach((row, rowIndex) => {
      for (let i = 1; i <= seatsPerRow; i++) {
        const id = `${row}${i}`;
        const isReserved = Math.random() < 0.2;
        seats.push({
          id,
          row,
          number: i.toString(),
          price: rowIndex < 3 ? 850 : rowIndex < 6 ? 450 : 250,
          status: isReserved ? 'reserved' : selectedSeats.includes(id) ? 'selected' : 'available',
        });
      }
    });
    return seats;
  };

  const [seats] = useState<Seat[]>(generateSeats());

  return (
    <div className="w-full max-w-4xl mx-auto p-8 bg-white rounded-3xl border border-slate-200 shadow-xl overflow-hidden">
      <div className="flex flex-col items-center gap-12">
        {/* Stage */}
        <div className="w-full h-12 bg-slate-900 rounded-b-3xl flex items-center justify-center relative overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-t from-primary/20 to-transparent" />
          <span className="text-white text-xs font-bold uppercase tracking-widest relative z-10">Stage</span>
        </div>

        {/* Seating Grid */}
        <div className="grid grid-cols-12 gap-3 md:gap-4">
          {seats.map((seat) => (
            <button
              key={seat.id}
              disabled={seat.status === 'reserved'}
              onClick={() => onSeatSelect(seat)}
              className={cn(
                "w-6 h-6 md:w-8 md:h-8 rounded-lg text-[10px] font-bold transition-all flex items-center justify-center relative group",
                seat.status === 'reserved'
                  ? "bg-slate-100 text-slate-300 cursor-not-allowed"
                  : selectedSeats.includes(seat.id)
                  ? "bg-primary text-white shadow-lg shadow-primary/20 scale-110"
                  : "bg-white border border-slate-200 text-slate-600 hover:border-primary hover:text-primary"
              )}
            >
              {seat.id}
              {seat.status !== 'reserved' && (
                <div className="absolute -top-10 left-1/2 -translate-x-1/2 px-2 py-1 bg-slate-900 text-white text-[10px] rounded opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap pointer-events-none z-20">
                  R{seat.price}
                </div>
              )}
            </button>
          ))}
        </div>

        {/* Legend */}
        <div className="flex items-center gap-8 pt-8 border-t border-slate-100 w-full justify-center">
          <div className="flex items-center gap-2">
            <div className="w-4 h-4 bg-white border border-slate-200 rounded" />
            <span className="text-xs font-medium text-slate-500">Available</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-4 h-4 bg-slate-100 rounded" />
            <span className="text-xs font-medium text-slate-500">Reserved</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-4 h-4 bg-primary rounded" />
            <span className="text-xs font-medium text-slate-500">Selected</span>
          </div>
        </div>
      </div>
    </div>
  );
};

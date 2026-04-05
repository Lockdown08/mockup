import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Home, Search, Ticket, User, Menu } from 'lucide-react';
import { cn } from '../lib/utils';

export const Header: React.FC = () => {
  return (
    <header className="sticky top-0 z-50 bg-background/80 backdrop-blur-md">
      <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
        <button className="p-2 -ml-2 text-white hover:text-primary transition-colors">
          <Menu className="w-6 h-6" />
        </button>
        
        <Link to="/" className="flex items-center gap-2">
          <span className="font-display font-black text-2xl tracking-tighter uppercase italic">
            Curator
          </span>
        </Link>

        <button className="w-10 h-10 rounded-full border-2 border-white/10 overflow-hidden hover:border-primary transition-all">
          <img 
            src="https://api.dicebear.com/7.x/avataaars/svg?seed=Felix" 
            alt="User" 
            className="w-full h-full object-cover"
          />
        </button>
      </div>
    </header>
  );
};

export const MobileNav: React.FC = () => {
  const location = useLocation();
  
  const navItems = [
    { icon: Home, label: 'HOME', path: '/' },
    { icon: Search, label: 'SEARCH', path: '/search' },
    { icon: Ticket, label: 'TICKETS', path: '/tickets' },
    { icon: User, label: 'PROFILE', path: '/profile' },
  ];

  return (
    <nav className="fixed bottom-0 left-0 right-0 z-50 mobile-nav-blur pb-safe">
      <div className="max-w-md mx-auto px-6 h-20 flex items-center justify-between">
        {navItems.map((item) => {
          const isActive = location.pathname === item.path;
          return (
            <Link
              key={item.path}
              to={item.path}
              className={cn(
                "flex flex-col items-center gap-1.5 transition-all duration-300",
                isActive ? "text-primary scale-110" : "text-white/40 hover:text-white/60"
              )}
            >
              <item.icon className={cn("w-6 h-6", isActive && "fill-primary/20")} />
              <span className="text-[10px] font-bold tracking-widest uppercase">{item.label}</span>
            </Link>
          );
        })}
      </div>
    </nav>
  );
};

export const Footer: React.FC = () => {
  return (
    <footer className="bg-background text-white/20 py-12 pb-32 border-t border-white/5 text-center">
      <div className="max-w-7xl mx-auto px-6">
        <span className="font-display font-black text-xl tracking-tighter uppercase italic mb-4 block">
          Curator
        </span>
        <p className="text-xs font-medium tracking-widest uppercase">
          © 2026 CURATOR APP. ALL RIGHTS RESERVED.
        </p>
      </div>
    </footer>
  );
};


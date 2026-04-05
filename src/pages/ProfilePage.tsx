import React from 'react';
import { User, Settings, CreditCard, Bell, Shield, LogOut, ChevronRight, Heart, Star, Ticket } from 'lucide-react';

export const ProfilePage: React.FC = () => {
  const user = {
    name: 'Titus Mokoena',
    email: 'hbkTITUS4@gmail.com',
    avatar: 'https://picsum.photos/seed/titus/200/200',
    stats: [
      { label: 'Tickets', value: '12', icon: Ticket },
      { label: 'Favorites', value: '24', icon: Heart },
      { label: 'Points', value: '850', icon: Star },
    ],
  };

  const sections = [
    {
      title: 'Account',
      items: [
        { label: 'Personal Information', icon: User, color: 'text-blue-400' },
        { label: 'Payment Methods', icon: CreditCard, color: 'text-emerald-400' },
        { label: 'Security', icon: Shield, color: 'text-amber-400' },
      ],
    },
    {
      title: 'Preferences',
      items: [
        { label: 'Notifications', icon: Bell, color: 'text-purple-400' },
        { label: 'Settings', icon: Settings, color: 'text-slate-400' },
      ],
    },
  ];

  return (
    <div className="max-w-7xl mx-auto px-6 py-8 pb-32">
      <div className="flex flex-col gap-12">
        <div className="flex flex-col items-center text-center gap-6">
          <div className="relative">
            <div className="w-32 h-32 rounded-[2.5rem] overflow-hidden border-4 border-primary/20 shadow-2xl">
              <img src={user.avatar} alt={user.name} className="w-full h-full object-cover" referrerPolicy="no-referrer" />
            </div>
            <div className="absolute -bottom-2 -right-2 w-10 h-10 bg-primary text-background rounded-2xl flex items-center justify-center shadow-2xl">
              <Settings className="w-5 h-5" />
            </div>
          </div>
          <div>
            <h1 className="text-3xl font-display font-black text-white uppercase tracking-tighter italic mb-2">{user.name}</h1>
            <p className="text-white/40 font-bold uppercase tracking-widest text-[10px]">{user.email}</p>
          </div>
        </div>

        <div className="grid grid-cols-3 gap-4">
          {user.stats.map((stat) => (
            <div key={stat.label} className="bg-surface border border-white/5 p-6 rounded-[2rem] text-center space-y-2 hover:border-primary/50 transition-all group">
              <stat.icon className="w-5 h-5 text-primary mx-auto group-hover:scale-110 transition-transform" />
              <div className="text-xl font-display font-black text-white uppercase tracking-tighter italic">{stat.value}</div>
              <div className="text-[10px] font-black text-white/20 uppercase tracking-widest">{stat.label}</div>
            </div>
          ))}
        </div>

        <div className="space-y-12">
          {sections.map((section) => (
            <div key={section.title} className="space-y-6">
              <h3 className="text-xs font-black text-white/20 uppercase tracking-widest px-4">{section.title}</h3>
              <div className="bg-surface border border-white/5 rounded-[2.5rem] overflow-hidden">
                {section.items.map((item, idx) => (
                  <button
                    key={item.label}
                    className={cn(
                      "w-full flex items-center justify-between p-6 hover:bg-white/5 transition-all group",
                      idx !== section.items.length - 1 && "border-b border-white/5"
                    )}
                  >
                    <div className="flex items-center gap-4">
                      <div className={cn("p-3 rounded-2xl bg-white/5", item.color)}>
                        <item.icon className="w-5 h-5" />
                      </div>
                      <span className="text-sm font-bold text-white group-hover:text-primary transition-colors">{item.label}</span>
                    </div>
                    <ChevronRight className="w-5 h-5 text-white/20 group-hover:text-primary transition-colors" />
                  </button>
                ))}
              </div>
            </div>
          ))}
        </div>

        <button className="w-full flex items-center justify-center gap-3 p-6 bg-red-500/10 border border-red-500/20 rounded-[2.5rem] text-red-500 font-black text-sm uppercase tracking-widest hover:bg-red-500/20 transition-all">
          <LogOut className="w-5 h-5" />
          Log Out
        </button>

        <p className="text-center text-[10px] font-black text-white/10 uppercase tracking-widest">
          Curator App • Version 2.4.0
        </p>
      </div>
    </div>
  );
};

// Helper function for conditional classes
function cn(...classes: (string | boolean | undefined)[]) {
  return classes.filter(Boolean).join(' ');
}

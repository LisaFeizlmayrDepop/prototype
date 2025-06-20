"use client";

import type { Dispatch, SetStateAction } from 'react';
import { Home, Compass, PlusSquare, Inbox, User } from 'lucide-react';
import { cn } from '@/lib/utils';

type Tab = 'home' | 'discover' | 'sell' | 'inbox' | 'profile';

interface BottomNavProps {
  activeTab: Tab;
  setActiveTab: Dispatch<SetStateAction<Tab>>;
}

const navItems = [
  { id: 'home', label: 'Home', icon: Home },
  { id: 'discover', label: 'Discover', icon: Compass },
  { id: 'sell', label: 'Sell', icon: PlusSquare },
  { id: 'inbox', label: 'Inbox', icon: Inbox },
  { id: 'profile', label: 'My Depop', icon: User },
] as const;


export default function BottomNav({ activeTab, setActiveTab }: BottomNavProps) {
  return (
    <nav className="absolute bottom-0 left-0 right-0 h-20 bg-background/95 backdrop-blur-sm border-t border-neutral-200 flex justify-around items-center">
      {navItems.map((item) => {
        const isActive = activeTab === item.id;
        return (
          <button
            key={item.id}
            onClick={() => setActiveTab(item.id)}
            className="flex flex-col items-center justify-center gap-1 text-neutral-500 focus:outline-none focus:text-primary"
            aria-current={isActive ? 'page' : undefined}
          >
            <item.icon className={cn("h-6 w-6 transition-colors", isActive ? "text-primary" : "text-neutral-500")} />
            <span className={cn("text-xs transition-colors", isActive ? "text-primary font-bold" : "text-neutral-500")}>{item.label}</span>
          </button>
        );
      })}
    </nav>
  );
}

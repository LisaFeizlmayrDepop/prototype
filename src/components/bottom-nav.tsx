
"use client";

import type { Dispatch, SetStateAction } from 'react';
import { Home, Search, Plus, Mail, User } from 'lucide-react';
import { cn } from '@/lib/utils';

type Tab = 'home' | 'discover' | 'sell' | 'inbox' | 'profile';

interface BottomNavProps {
  activeTab: Tab;
  setActiveTab: (tab: Tab) => void;
  hasUnreadInbox?: boolean;
  hasUnreadMyDepop?: boolean;
}

const navItems = [
  { id: 'home', label: 'Home', icon: Home },
  { id: 'discover', label: 'Discover', icon: Search },
  { id: 'sell', label: 'Sell', icon: Plus },
  { id: 'inbox', label: 'Inbox', icon: Mail },
  { id: 'profile', label: 'My Depop', icon: User },
] as const;


export default function BottomNav({ activeTab, setActiveTab, hasUnreadInbox, hasUnreadMyDepop }: BottomNavProps) {
  return (
    <nav className="absolute bottom-0 left-0 right-0 h-20 bg-background/95 backdrop-blur-sm border-t border-neutral-200 flex justify-around items-center">
      {navItems.map((item) => {
        const isActive = activeTab === item.id;
        const Icon = item.icon;
        return (
          <button
            key={item.id}
            onClick={() => setActiveTab(item.id)}
            className="flex flex-col items-center justify-center gap-1 text-neutral-500 focus:outline-none p-2"
            aria-label={item.label}
            aria-current={isActive ? 'page' : undefined}
          >
            <div className="relative">
              <Icon 
                className={cn(
                  "h-7 w-7 transition-colors", 
                  isActive ? "text-foreground" : "text-muted-foreground"
                )}
                fill={(isActive && ['home', 'inbox', 'profile'].includes(item.id)) ? 'currentColor' : 'none'}
              />
              {item.id === 'inbox' && hasUnreadInbox && (
                <span className="absolute -top-0.5 -right-0.5 block h-2 w-2 rounded-full bg-red-500 ring-1 ring-background" />
              )}
               {item.id === 'profile' && hasUnreadMyDepop && (
                <span className="absolute -top-0.5 -right-0.5 block h-2 w-2 rounded-full bg-red-500 ring-1 ring-background" />
              )}
            </div>
            <span className={cn("text-xs", isActive ? "text-foreground font-bold" : "text-muted-foreground")}>{item.label}</span>
          </button>
        );
      })}
    </nav>
  );
}

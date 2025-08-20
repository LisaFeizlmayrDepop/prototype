
"use client";

import type { Dispatch, SetStateAction } from 'react';
import { Home, Search, Plus, Mail, User, FlaskConical } from 'lucide-react';
import { cn } from '@/lib/utils';
import { useSimulation } from '@/contexts/simulation-context';

type Tab = 'home' | 'discover' | 'sell' | 'inbox' | 'profile' | 'testing';

interface BottomNavProps {
  activeTab: Tab;
  setActiveTab: (tab: Tab) => void;
  unreadInboxCount?: number;
  hasUnreadMyDepop?: boolean;
  hasUnreadTesting?: boolean;
}

const baseNavItems = [
  { id: 'home', label: 'Home', icon: Home },
  { id: 'discover', label: 'Discover', icon: Search },
  { id: 'sell', label: 'Sell', icon: Plus },
  { id: 'inbox', label: 'Inbox', icon: Mail },
  { id: 'profile', label: 'My Depop', icon: User },
] as const;

const testingNavItem = { id: 'testing', label: 'Testing', icon: FlaskConical } as const;


export default function BottomNav({ activeTab, setActiveTab, unreadInboxCount = 0, hasUnreadMyDepop, hasUnreadTesting }: BottomNavProps) {
  const { showTestingTab } = useSimulation();

  const navItems = showTestingTab ? [...baseNavItems, testingNavItem] : baseNavItems;

  return (
    <nav className="absolute bottom-0 left-0 right-0 h-20 bg-background/95 backdrop-blur-sm border-t border-neutral-200 flex justify-around items-center">
      {navItems.map((item) => {
        const isActive = activeTab === item.id;
        const Icon = item.icon;
        return (
          <button
            key={item.id}
            onClick={() => setActiveTab(item.id as Tab)}
            className="flex flex-col items-center justify-center gap-1 text-neutral-500 focus:outline-none p-2"
            aria-label={item.label}
            aria-current={isActive ? 'page' : undefined}
          >
            <div className="relative">
              <Icon 
                className={cn(
                  "h-6 w-6 transition-colors", 
                  isActive ? "text-foreground" : "text-muted-foreground"
                )}
                fill={(isActive && ['home', 'inbox', 'profile'].includes(item.id)) ? 'currentColor' : 'none'}
              />
              {item.id === 'inbox' && unreadInboxCount > 0 && (
                <div className="absolute -top-1.5 -right-2.5 flex items-center justify-center min-w-[18px] h-4 px-1 text-xs font-bold text-white bg-red-500 rounded-full border-2 border-background">
                  {unreadInboxCount}
                </div>
              )}
               {item.id === 'profile' && hasUnreadMyDepop && (
                <span className="absolute -top-0.5 -right-0.5 block h-2 w-2 rounded-full bg-red-500 ring-1 ring-background" />
              )}
               {item.id === 'testing' && hasUnreadTesting && (
                <span className="absolute -top-0.5 -right-0.5 block h-2 w-2 rounded-full bg-red-500 ring-1 ring-background" />
              )}
            </div>
            <span className={cn("text-xs font-nav", isActive ? "text-foreground font-bold" : "text-muted-foreground font-normal")}>{item.label}</span>
          </button>
        );
      })}
    </nav>
  );
}

"use client";

import { useState } from 'react';
import BottomNav from '@/components/bottom-nav';
import HomeTab from '@/components/tabs/home';
import DiscoverTab from '@/components/tabs/discover';
import SellTab from '@/components/tabs/sell';
import InboxTab from '@/components/tabs/inbox';
import MyDepopTab from '@/components/tabs/my-depop';

type Tab = 'home' | 'discover' | 'sell' | 'inbox' | 'profile';

export default function AppPage() {
  const [activeTab, setActiveTab] = useState<Tab>('home');

  const renderContent = () => {
    switch (activeTab) {
      case 'home':
        return <HomeTab />;
      case 'discover':
        return <DiscoverTab />;
      case 'sell':
        return <SellTab />;
      case 'inbox':
        return <InboxTab />;
      case 'profile':
        return <MyDepopTab />;
      default:
        return <HomeTab />;
    }
  };

  return (
    <div className="bg-muted flex justify-center items-center min-h-screen">
      <div className="w-full max-w-sm h-[844px] max-h-[844px] bg-background shadow-2xl rounded-3xl overflow-hidden flex flex-col relative">
        <div className="flex-grow overflow-y-auto pb-20 scrollbar-hide">
          {renderContent()}
        </div>
        <BottomNav activeTab={activeTab} setActiveTab={setActiveTab} />
      </div>
    </div>
  );
}

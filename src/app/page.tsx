"use client";

import { Suspense } from 'react';
import { useSearchParams, useRouter } from 'next/navigation';
import BottomNav from '@/components/bottom-nav';
import HomeTab from '@/components/tabs/home';
import DiscoverTab from '@/components/tabs/discover';
import SellTab from '@/components/tabs/sell';
import InboxTab from '@/components/tabs/inbox';
import MyDepopTab from '@/components/tabs/my-depop';

type Tab = 'home' | 'discover' | 'sell' | 'inbox' | 'profile';

function isTab(tab: string | null): tab is Tab {
    return ['home', 'discover', 'sell', 'inbox', 'profile'].includes(tab || '');
}

function AppContent() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const tabParam = searchParams.get('tab');
  
  const activeTab: Tab = isTab(tabParam) ? tabParam : 'home';

  const handleSetTab = (tab: Tab) => {
    router.push(`/?tab=${tab}`, { scroll: false });
  }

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
        <BottomNav activeTab={activeTab} setActiveTab={handleSetTab} />
      </div>
    </div>
  );
}


export default function AppPage() {
  // useSearchParams requires a Suspense boundary.
  return (
    <Suspense>
      <AppContent />
    </Suspense>
  );
}

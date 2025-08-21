
"use client";

import { useSearchParams, useRouter } from 'next/navigation';
import { Button } from '@/components/ui/button';
import BottomNav from '@/components/bottom-nav';
import HomeTab from '@/components/tabs/home';
import DiscoverTab from '@/components/tabs/discover';
import SellTab from '@/components/tabs/sell';
import InboxTab from '@/components/tabs/inbox';
import MyDepopTab from '@/components/tabs/my-depop';
import TestingTab from '@/components/tabs/testing';
import { useSimulation } from '@/contexts/simulation-context';
import React from 'react';
import FloatingActionButtons from './floating-action-buttons';

type Tab = 'home' | 'discover' | 'sell' | 'inbox' | 'profile' | 'testing';

function isTab(tab: string | null): tab is Tab {
    return ['home', 'discover', 'sell', 'inbox', 'profile', 'testing'].includes(tab || '');
}

export default function AppContent() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const tabParam = searchParams.get('tab');
  
  const activeTab: Tab = isTab(tabParam) ? tabParam : 'home';

  const { offerCount, saleCount, purchaseCount, messageCount, depopMessageCount, disputeCount, sellerOfferCount, likeCount } = useSimulation();
  const [isMounted, setIsMounted] = React.useState(false);
  React.useEffect(() => {
    setIsMounted(true);
  }, []);
  
  const unreadInboxCount = isMounted ? purchaseCount + messageCount + depopMessageCount + offerCount + sellerOfferCount + saleCount : 0;
  const hasUnreadMyDepop = false;
  const hasUnreadTesting = isMounted && (offerCount > 0 || saleCount > 0 || purchaseCount > 0 || messageCount > 0 || depopMessageCount > 0 || disputeCount > 0 || sellerOfferCount > 0 || likeCount > 0);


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
      case 'testing':
        return <TestingTab />;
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
        <BottomNav activeTab={activeTab} setActiveTab={handleSetTab} unreadInboxCount={unreadInboxCount} hasUnreadMyDepop={hasUnreadMyDepop} hasUnreadTesting={hasUnreadTesting} />
        <FloatingActionButtons />
      </div>
    </div>
  );
}

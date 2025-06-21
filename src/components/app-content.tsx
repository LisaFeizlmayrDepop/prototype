
"use client";

import { useSearchParams, useRouter } from 'next/navigation';
import Link from 'next/link';
import { Cog } from 'lucide-react';
import { Button } from '@/components/ui/button';
import BottomNav from '@/components/bottom-nav';
import HomeTab from '@/components/tabs/home';
import DiscoverTab from '@/components/tabs/discover';
import SellTab from '@/components/tabs/sell';
import InboxTab from '@/components/tabs/inbox';
import MyDepopTab from '@/components/tabs/my-depop';
import { useSimulation } from '@/contexts/simulation-context';
import React from 'react';

type Tab = 'home' | 'discover' | 'sell' | 'inbox' | 'profile';

function isTab(tab: string | null): tab is Tab {
    return ['home', 'discover', 'sell', 'inbox', 'profile'].includes(tab || '');
}

export default function AppContent() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const tabParam = searchParams.get('tab');
  
  const activeTab: Tab = isTab(tabParam) ? tabParam : 'home';

  const { offerCount, saleCount, purchaseCount, messageCount, depopMessageCount, disputeCount } = useSimulation();
  const [isMounted, setIsMounted] = React.useState(false);
  React.useEffect(() => {
    setIsMounted(true);
  }, []);
  
  const hasUnreadInbox = isMounted && (purchaseCount > 0 || messageCount > 0 || depopMessageCount > 0);
  const hasUnreadMyDepop = isMounted && (saleCount > 0 || offerCount > 0 || disputeCount > 0);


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
        <BottomNav activeTab={activeTab} setActiveTab={handleSetTab} hasUnreadInbox={hasUnreadInbox} hasUnreadMyDepop={hasUnreadMyDepop} />
        <Link href="/simulation" className="absolute bottom-24 right-4 z-20">
            <Button variant="secondary" size="icon" className="rounded-full h-12 w-12 shadow-lg border animate-spin-slow">
                <Cog className="h-6 w-6" />
            </Button>
        </Link>
      </div>
    </div>
  );
}

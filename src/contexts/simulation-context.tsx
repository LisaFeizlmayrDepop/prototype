'use client';
import { createContext, useContext, useState, ReactNode } from 'react';

type UserType = 'beginner' | 'hvs';

interface SimulationContextType {
  saleCount: number;
  setSaleCount: (count: number) => void;
  offerCount: number;
  setOfferCount: (count: number) => void;
  purchaseCount: number;
  setPurchaseCount: (count: number) => void;
  messageCount: number;
  setMessageCount: (count: number) => void;
  disputeCount: number;
  setDisputeCount: (count: number) => void;
  depopMessageCount: number;
  setDepopMessageCount: (count: number) => void;
  likeCount: number;
  setLikeCount: (count: number) => void;
  sellerOfferCount: number;
  setSellerOfferCount: (count: number) => void;
  showTestingTab: boolean;
  setShowTestingTab: (show: boolean) => void;
  userType: UserType;
  setUserType: (type: UserType) => void;
  showWelcomeChecklist: boolean;
  setShowWelcomeChecklist: (show: boolean) => void;
}

const SimulationContext = createContext<SimulationContextType | undefined>(undefined);

export function SimulationProvider({ children }: { children: ReactNode }) {
  const [saleCount, setSaleCount] = useState(0);
  const [offerCount, setOfferCount] = useState(0);
  const [purchaseCount, setPurchaseCount] = useState(0);
  const [messageCount, setMessageCount] = useState(0);
  const [disputeCount, setDisputeCount] = useState(0);
  const [depopMessageCount, setDepopMessageCount] = useState(0);
  const [likeCount, setLikeCount] = useState(0);
  const [sellerOfferCount, setSellerOfferCount] = useState(0);
  const [showTestingTab, setShowTestingTab] = useState(false);
  const [userType, setUserType] = useState<UserType>('hvs');
  const [showWelcomeChecklist, setShowWelcomeChecklist] = useState(false);

  const value = {
    saleCount,
    setSaleCount: (count: number) => setSaleCount(Math.max(0, count)),
    offerCount,
    setOfferCount: (count: number) => setOfferCount(Math.max(0, count)),
    purchaseCount,
    setPurchaseCount: (count: number) => setPurchaseCount(Math.max(0, count)),
    messageCount,
    setMessageCount: (count: number) => setMessageCount(Math.max(0, count)),
    disputeCount,
    setDisputeCount: (count: number) => setDisputeCount(Math.max(0, count)),
    depopMessageCount,
    setDepopMessageCount: (count: number) => setDepopMessageCount(Math.max(0, count)),
    likeCount,
    setLikeCount: (count: number) => setLikeCount(Math.max(0, count)),
    sellerOfferCount,
    setSellerOfferCount: (count: number) => setSellerOfferCount(Math.max(0, count)),
    showTestingTab,
    setShowTestingTab,
    userType,
    setUserType,
    showWelcomeChecklist,
    setShowWelcomeChecklist,
  };

  return (
    <SimulationContext.Provider value={value}>
      {children}
    </SimulationContext.Provider>
  );
}

export function useSimulation() {
  const context = useContext(SimulationContext);
  if (context === undefined) {
    throw new Error('useSimulation must be used within a SimulationProvider');
  }
  return context;
}

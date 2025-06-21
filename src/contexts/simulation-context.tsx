'use client';
import { createContext, useContext, useState, ReactNode } from 'react';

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
  showConfetti: boolean;
  triggerConfetti: () => void;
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
  const [showConfetti, setShowConfetti] = useState(false);

  const triggerConfetti = () => {
    setShowConfetti(true);
    setTimeout(() => {
      setShowConfetti(false);
    }, 4000); // Confetti celebration lasts 4 seconds
  };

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
    showConfetti,
    triggerConfetti,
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

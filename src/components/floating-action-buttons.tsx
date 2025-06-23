'use client';

import { useSimulation } from '@/contexts/simulation-context';
import { Button } from '@/components/ui/button';
import { Cog, DollarSign, FlaskConical, User } from 'lucide-react';
import Link from 'next/link';
import { useToast } from "@/hooks/use-toast";
import { cn } from '@/lib/utils';

export default function FloatingActionButtons() {
    const { 
        saleCount, 
        setSaleCount, 
        showTestingTab, 
        setShowTestingTab,
        userType,
        setUserType
    } = useSimulation();
    const { toast } = useToast();

    const handleSaleClick = () => {
        setSaleCount(saleCount + 1);
        toast({
            title: "Cha-ching!",
            description: "You've made a sale.",
        });
    };

    const handleTestingClick = () => {
        const newState = !showTestingTab;
        setShowTestingTab(newState);
        toast({
            title: `Testing Tab ${newState ? 'Enabled' : 'Disabled'}`,
        });
    };

    const handleUserTypeClick = () => {
        const newUserType = userType === 'hvs' ? 'beginner' : 'hvs';
        setUserType(newUserType);
        toast({
            title: 'User Profile Switched',
            description: `Now simulating a ${newUserType === 'hvs' ? 'High Volume Seller' : 'Beginner'} experience.`,
        });
    };

    return (
        <div className="absolute bottom-24 right-4 z-20 flex items-center gap-3">
            <Button
                variant="secondary"
                size="icon"
                className="rounded-full h-12 w-12 shadow-lg border bg-green-500 hover:bg-green-600 text-white"
                onClick={handleSaleClick}
                aria-label="Trigger new sale"
            >
                <DollarSign className="h-6 w-6" />
            </Button>
            <Button
                variant="secondary"
                size="icon"
                className={cn(
                    "rounded-full h-12 w-12 shadow-lg border",
                    userType === 'hvs' && "bg-blue-500 hover:bg-blue-600 text-white"
                )}
                onClick={handleUserTypeClick}
                aria-label="Toggle User Profile"
            >
                <User className="h-6 w-6" />
            </Button>
            <Button
                variant="secondary"
                size="icon"
                className={cn(
                    "rounded-full h-12 w-12 shadow-lg border",
                    showTestingTab && "bg-purple-500 hover:bg-purple-600 text-white"
                )}
                onClick={handleTestingClick}
                aria-label="Toggle Testing Tab"
            >
                <FlaskConical className="h-6 w-6" />
            </Button>
            <Link href="/simulation" aria-label="Open simulation command center">
                <Button variant="secondary" size="icon" className="rounded-full h-12 w-12 shadow-lg border animate-spin-slow">
                    <Cog className="h-6 w-6" />
                </Button>
            </Link>
        </div>
    );
}

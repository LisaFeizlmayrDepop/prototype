
"use client";

import { Camera, Tag, Truck } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';

const steps = [
    { icon: Camera, title: "List it", description: "Take a few photos and write a description." },
    { icon: Tag, title: "Set a price", description: "Decide how much you want to sell it for." },
    { icon: Truck, title: "Ship it", description: "Once it sells, ship it to the buyer." }
]

export default function SellTab() {
  return (
    <div className="p-4 animate-fade-in flex flex-col h-full">
        <header className="pt-4 pb-6">
            <h1 className="text-base font-bold font-headline">Sell your stuff</h1>
            <p className="text-muted-foreground">It's easy to get started.</p>
        </header>
        <div className="flex-grow space-y-4">
            {steps.map((step, index) => (
                <Card key={index} className="bg-secondary/50 border-none">
                    <CardHeader className="flex flex-row items-center gap-4 space-y-0 p-4">
                        <div className="bg-primary text-primary-foreground p-3 rounded-xl">
                            <step.icon className="w-6 h-6" />
                        </div>
                        <div>
                            <CardTitle className="text-base font-bold">{step.title}</CardTitle>
                            <CardDescription>{step.description}</CardDescription>
                        </div>
                    </CardHeader>
                </Card>
            ))}
        </div>
        <div className="py-4 mt-4">
             <Button size="lg" className="w-full font-bold text-base h-12">Start listing</Button>
        </div>
    </div>
  );
}

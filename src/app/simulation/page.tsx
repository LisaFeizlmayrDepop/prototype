
"use client";

import React, { useState } from 'react';
import { useRouter } from 'next/navigation';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { ChevronLeft, Play, Pause, RefreshCw, Cpu, Bot, AlertTriangle, PlusCircle, X, ShoppingBag, Tag } from 'lucide-react';
import { Separator } from '@/components/ui/separator';

interface Task {
  id: number;
  type: 'sale' | 'offer' | 'alert';
  description: string;
}

const initialTasks: Task[] = [
    { id: 1, type: 'sale', description: 'Simulate sale of "Vintage Tee"' },
    { id: 2, type: 'offer', description: 'Simulate offer for "$15 on Jacket"' },
];

const TaskIcon = ({ type }: { type: Task['type'] }) => {
    switch (type) {
        case 'sale':
            return <ShoppingBag className="w-5 h-5 text-muted-foreground flex-shrink-0" />;
        case 'offer':
            return <Tag className="w-5 h-5 text-muted-foreground flex-shrink-0" />;
        case 'alert':
            return <AlertTriangle className="w-5 h-5 text-muted-foreground flex-shrink-0" />;
        default:
            return null;
    }
};

function SimulationPageContent({ onBack }: { onBack: () => void }) {
    const [tasks, setTasks] = useState<Task[]>(initialTasks);

    const addTask = (type: 'sale' | 'offer' | 'alert', description: string) => {
        const newTask: Task = {
            id: Date.now(),
            type,
            description
        };
        setTasks(prevTasks => [...prevTasks, newTask]);
    };

    const removeTask = (taskId: number) => {
        setTasks(prevTasks => prevTasks.filter(task => task.id !== taskId));
    };

    return (
        <div className="animate-fade-in bg-background">
            <header className="sticky top-0 bg-background/95 backdrop-blur-sm z-10 p-2.5 flex items-center justify-center border-b">
                <Button variant="ghost" size="icon" className="h-9 w-9 absolute left-2" onClick={onBack}>
                    <ChevronLeft className="w-6 h-6" />
                </Button>
                <h1 className="text-lg font-bold">Simulation Command Center</h1>
            </header>
            
            <main className="p-4 space-y-6">
                <Card>
                    <CardHeader>
                        <CardTitle>Task Management</CardTitle>
                        <CardDescription>Add specific tasks to the simulation queue.</CardDescription>
                    </CardHeader>
                    <CardContent className="space-y-2">
                        <Button variant="outline" className="w-full justify-start" onClick={() => addTask('sale', 'Simulate sale of "Branded T-Shirt"')}>
                            <PlusCircle className="mr-2 h-4 w-4" /> Add: New Item Sale
                        </Button>
                        <Button variant="outline" className="w-full justify-start" onClick={() => addTask('offer', 'Simulate new offer on "Nike Sneakers"')}>
                            <PlusCircle className="mr-2 h-4 w-4" /> Add: New User Offer
                        </Button>
                        <Button variant="outline" className="w-full justify-start" onClick={() => addTask('alert', 'Simulate system maintenance alert')}>
                            <PlusCircle className="mr-2 h-4 w-4" /> Add: System Alert
                        </Button>
                    </CardContent>
                </Card>

                <Card>
                    <CardHeader>
                        <CardTitle>Scheduled Tasks</CardTitle>
                        <CardDescription>A list of tasks currently in the queue.</CardDescription>
                    </CardHeader>
                    <CardContent>
                        {tasks.length > 0 ? (
                            <div className="space-y-4">
                                {tasks.map((task, index) => (
                                    <React.Fragment key={task.id}>
                                        <div className="flex items-center justify-between">
                                            <div className="flex items-center gap-3">
                                                <TaskIcon type={task.type} />
                                                <span className="text-sm">{task.description}</span>
                                            </div>
                                            <Button variant="ghost" size="icon" className="h-8 w-8" onClick={() => removeTask(task.id)}>
                                                <X className="w-4 h-4" />
                                            </Button>
                                        </div>
                                        {index < tasks.length - 1 && <Separator />}
                                    </React.Fragment>
                                ))}
                            </div>
                        ) : (
                            <p className="text-sm text-muted-foreground text-center py-4">No tasks scheduled.</p>
                        )}
                    </CardContent>
                </Card>
                
                <Card>
                    <CardHeader>
                        <CardTitle>Simulation Control</CardTitle>
                        <CardDescription>Start, stop, or reset the simulation.</CardDescription>
                    </CardHeader>
                    <CardContent className="flex justify-around items-center gap-2">
                        <Button variant="outline" size="lg" className="flex-1">
                            <Play className="mr-2 h-4 w-4" /> Start
                        </Button>
                        <Button variant="outline" size="lg" className="flex-1">
                            <Pause className="mr-2 h-4 w-4" /> Pause
                        </Button>
                        <Button variant="destructive" size="lg" className="flex-1">
                            <RefreshCw className="mr-2 h-4 w-4" /> Reset
                        </Button>
                    </CardContent>
                </Card>

                <Card>
                    <CardHeader>
                        <CardTitle>System Status</CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-4">
                        <div className="flex items-center justify-between">
                            <div className="flex items-center gap-3 text-sm">
                                <Cpu className="w-5 h-5 text-muted-foreground" />
                                <span>CPU Load</span>
                            </div>
                            <span className="font-mono text-sm font-semibold">15%</span>
                        </div>
                        <Separator />
                         <div className="flex items-center justify-between">
                             <div className="flex items-center gap-3 text-sm">
                                <Bot className="w-5 h-5 text-muted-foreground" />
                                <span>Active Agents</span>
                            </div>
                            <span className="font-mono text-sm font-semibold">42</span>
                        </div>
                        <Separator />
                        <div className="flex items-center justify-between">
                             <div className="flex items-center gap-3 text-sm">
                                <AlertTriangle className="w-5 h-5 text-muted-foreground" />
                                <span>System Alerts</span>
                            </div>
                            <span className="font-mono text-sm font-semibold text-destructive">3</span>
                        </div>
                    </CardContent>
                </Card>
                
                <Card>
                    <CardHeader>
                        <CardTitle>Event Log</CardTitle>
                        <CardDescription>Real-time stream of simulation events.</CardDescription>
                    </CardHeader>
                    <CardContent className="bg-muted h-48 rounded-md p-2 font-mono text-xs overflow-y-auto">
                        <p>[11:53:05] Simulation initialized.</p>
                        <p>[11:53:06] Agent 'buyer-1' created.</p>
                        <p>[11:53:07] Agent 'seller-1' listed item 'Vintage Tee'.</p>
                        <p>[11:53:08] Agent 'buyer-1' made offer on 'Vintage Tee'.</p>
                    </CardContent>
                </Card>
            </main>
        </div>
    );
}

export default function SimulationRoute() {
    const router = useRouter();

    return (
        <div className="bg-muted flex justify-center items-center min-h-screen">
            <div className="w-full max-w-sm h-[844px] max-h-[844px] bg-background shadow-2xl rounded-3xl overflow-hidden flex flex-col relative">
                <div className="flex-grow overflow-y-auto pb-4 scrollbar-hide">
                    <SimulationPageContent onBack={() => router.push('/')} />
                </div>
            </div>
        </div>
    );
}

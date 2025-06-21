"use client";

import {
    ChartContainer,
    ChartTooltip,
    ChartTooltipContent,
} from "@/components/ui/chart";
import { CartesianGrid, Line, LineChart, XAxis, YAxis } from 'recharts';

const chartConfig = {
    sales: {
        label: "Sales",
        color: "hsl(var(--primary))",
    },
};

const salesChartData = [
    { day: 'Mon', sales: 200 },
    { day: 'Tue', sales: 300 },
    { day: 'Wed', sales: 250 },
    { day: 'Thu', sales: 400 },
    { day: 'Fri', sales: 350 },
    { day: 'Sat', sales: 500 },
    { day: 'Sun', sales: 450 },
];

export default function SalesChart() {
    return (
        <ChartContainer config={chartConfig} className="h-full w-full">
            <LineChart data={salesChartData} margin={{ top: 5, right: 10, left: -20, bottom: -10 }}>
                <CartesianGrid vertical={false} strokeDasharray="3 3" />
                <XAxis dataKey="day" tickLine={false} axisLine={false} tickMargin={8} tick={{ fontSize: 12 }} />
                <YAxis tickLine={false} axisLine={false} tickMargin={8} tick={{ fontSize: 12 }}/>
                <ChartTooltip cursor={false} content={<ChartTooltipContent indicator="dot" />} />
                <Line dataKey="sales" type="monotone" stroke="hsl(var(--primary))" strokeWidth={2} dot={false} />
            </LineChart>
        </ChartContainer>
    );
}

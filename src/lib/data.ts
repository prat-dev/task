import type { ChartConfig } from "@/components/ui/chart";

export const kpiData = {
    revenue: {
        title: "Revenue",
        value: "$45,231.89",
        change: "+20.1%",
        isPositive: true,
    },
    users: {
        title: "Users",
        value: "+2,350",
        change: "+180.1%",
        isPositive: true,
    },
    conversions: {
        title: "Conversions",
        value: "+12,234",
        change: "+19%",
        isPositive: true,
    },
    growth: {
        title: "Growth",
        value: "+573",
        change: "-2.1%",
        isPositive: false,
    },
};

export const lineChartData = [
    { month: "January", revenue: 4000 },
    { month: "February", revenue: 3000 },
    { month: "March", revenue: 5000 },
    { month: "April", revenue: 4500 },
    { month: "May", revenue: 6000 },
    { month: "June", revenue: 7500 },
];

export const barChartData = [
    { channel: "Organic", users: 1200 },
    { channel: "Social", users: 950 },
    { channel: "Referral", users: 700 },
    { channel: "Direct", users: 500 },
    { channel: "Paid", users: 300 },
];

export const pieChartData = [
    { source: "Google", conversions: 456, fill: "hsl(var(--chart-1))" },
    { source: "Facebook", conversions: 321, fill: "hsl(var(--chart-2))" },
    { source: "Twitter", conversions: 234, fill: "hsl(var(--chart-3))" },
    { source: "Other", conversions: 198, fill: "hsl(var(--chart-4))" },
];

export const chartConfig = {
    revenue: {
      label: "Revenue",
      color: "hsl(var(--primary))",
    },
    users: {
        label: "Users",
        color: "hsl(var(--primary))",
    },
    conversions: {
        label: "Conversions",
    },
    source: {
        label: "Source",
    }
} satisfies ChartConfig;


export type Campaign = {
    id: string;
    name: string;
    status: 'active' | 'paused' | 'completed';
    budget: number;
    conversions: number;
};

export const campaignData: Campaign[] = [
    { id: "1", name: "Summer Sale 2024", status: "completed", budget: 5000, conversions: 450 },
    { id: "2", name: "Q3 Brand Awareness", status: "active", budget: 10000, conversions: 120 },
    { id: "3", name: "Holiday Special", status: "paused", budget: 7500, conversions: 300 },
    { id: "4", name: "New Product Launch", status: "active", budget: 15000, conversions: 80 },
    { id: "5", name: "Email Marketing Push", status: "completed", budget: 2500, conversions: 600 },
    { id: "6", name: "SEO Optimization Campaign", status: "active", budget: 8000, conversions: 55 },
    { id: "7", name: "Social Media Giveaway", status: "completed", budget: 1500, conversions: 1200 },
    { id: "8", name: "Q4 Lead Generation", status: "paused", budget: 12000, conversions: 250 },
    { id: "9", name: "Influencer Collab", status: "active", budget: 20000, conversions: 150 },
    { id: "10", name: "Content Marketing Q2", status: "completed", budget: 6000, conversions: 350 },
];

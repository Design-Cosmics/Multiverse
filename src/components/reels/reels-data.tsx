import type { PhoneScreenSpec } from "@/components/home/PhoneShowcase";
import {
  AutomationScreen,
  ChatScreen,
  CheckoutScreen,
  DashboardScreen,
  FeedScreen,
  ReelScreen,
  VoiceScreen,
} from "@/components/home/phone-screens";

export const reelCategories = ["Marketing", "AI", "Apps"] as const;
export type ReelCategory = (typeof reelCategories)[number];

/**
 * Reels shown on /reels. Each one is drawn in code (`render`) or a real clip: put a vertical 9:16 MP4
 * in /public/reels and set `video: "/reels/your-clip.mp4"` (plus an optional `poster` image).
 */
export type Reel = PhoneScreenSpec & {
  id: string;
  title: string;
  client: string;
  category: ReelCategory;
  description: string;
  views: string;
};

export const reels: Reel[] = [
  {
    id: "launch",
    title: "Site launch teaser",
    client: "Halden Logistics",
    category: "Marketing",
    description: "A 10-second launch teaser that drove 4,800 visits to the new site in its first week.",
    views: "48.2k",
    label: "Launch reel",
    render: () => <ReelScreen scene="city" words={["POV:", "your", "site", "loads", "in", "0.8s"]} highlight="0.8s" likes="48.2k" />,
  },
  {
    id: "results",
    title: "Results in 90 days",
    client: "Northwind Clinics",
    category: "Marketing",
    description: "A performance-marketing case study, cut as a reel for paid social.",
    views: "112k",
    label: "Results reel",
    render: () => <ReelScreen scene="orbs" words={["We", "3x'd", "their", "leads", "in", "90", "days"]} highlight="3x'd" likes="112k" duration={9} />,
  },
  {
    id: "voice",
    title: "AI voice receptionist",
    client: "Bluepeak Dental",
    category: "AI",
    description: "A voice agent that answers calls, books appointments and syncs with the clinic calendar.",
    views: "31.5k",
    label: "Voice agent",
    render: () => <VoiceScreen />,
  },
  {
    id: "feed",
    title: "Community app",
    client: "Kinfolk",
    category: "Apps",
    description: "A cross-platform social app: feed, stories and messaging, shipped to both stores in 12 weeks.",
    views: "22.7k",
    label: "Consumer app",
    render: () => <FeedScreen />,
  },
  {
    id: "brand",
    title: "Rebrand reveal",
    client: "Fernway",
    category: "Marketing",
    description: "The reveal reel for a full brand refresh: logo, colour and motion system.",
    views: "27.9k",
    label: "Brand reel",
    render: () => <ReelScreen scene="studio" words={["New", "brand.", "Same", "team.", "Zero", "agencies."]} highlight="Zero" likes="27.9k" />,
  },
  {
    id: "chat",
    title: "Support chatbot",
    client: "Fernway",
    category: "AI",
    description: "An AI assistant trained on the product catalogue that resolves 68% of support chats.",
    views: "19.4k",
    label: "AI chatbot",
    render: () => <ChatScreen />,
  },
  {
    id: "dashboard",
    title: "SaaS analytics on mobile",
    client: "Lumio",
    category: "Apps",
    description: "Real-time revenue and usage dashboards in a companion app for a B2B SaaS.",
    views: "15.1k",
    label: "SaaS dashboard",
    render: () => <DashboardScreen />,
  },
  {
    id: "app-store",
    title: "Idea to App Store",
    client: "Multiverse Digital",
    category: "Marketing",
    description: "Our own reel: how we take an app from first sketch to App Store in one quarter.",
    views: "64.3k",
    label: "App reel",
    render: () => <ReelScreen scene="city" words={["Idea", "to", "App", "Store", "in", "12", "weeks"]} highlight="12" likes="64.3k" duration={9} />,
  },
  {
    id: "automation",
    title: "Lead automation",
    client: "Northwind Clinics",
    category: "AI",
    description: "Every new lead is qualified, routed to the CRM and followed up automatically.",
    views: "12.8k",
    label: "Automation",
    render: () => <AutomationScreen />,
  },
  {
    id: "checkout",
    title: "One-tap checkout",
    client: "Fernway",
    category: "Apps",
    description: "A redesigned mobile checkout that lifted conversion by 27%.",
    views: "18.6k",
    label: "Commerce",
    lightStatus: true,
    render: () => <CheckoutScreen />,
  },
  {
    id: "seo",
    title: "Page one on Google",
    client: "Bluepeak Dental",
    category: "Marketing",
    description: "A local SEO win, told in eight seconds.",
    views: "21.2k",
    label: "SEO reel",
    render: () => <ReelScreen scene="orbs" words={["From", "page", "5", "to", "#1", "on", "Google"]} highlight="#1" likes="21.2k" />,
  },
  {
    id: "agents",
    title: "AI agents, explained",
    client: "Multiverse Digital",
    category: "AI",
    description: "Our explainer on what AI agents can take off your team's plate.",
    views: "38.9k",
    label: "AI reel",
    render: () => <ReelScreen scene="studio" words={["Your", "next", "hire", "is", "an", "AI", "agent"]} highlight="AI" likes="38.9k" duration={9} />,
  },
];

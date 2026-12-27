export const DISCORD_INVITE = "https://discord.gg/Ygv4efbGFy";
export const TERMS_PATH = "/terms";

export const NAV_LINKS = [
  { label: "Features", href: "#features" },
  { label: "Screenshots", href: "#screenshots" },
  { label: "Pricing", href: "#pricing" },
  { label: "How to buy", href: "#how-to-buy" },
  { label: "FAQ", href: "#faq" },
] as const;

export interface Tier {
  id: string;
  name: string;
  price: number;
  duration: string;
  featured?: boolean;
  includes: string[];
}

const BASE_INCLUDES = [
  "Every Malice feature",
  "Key delivered in Discord",
  "Binds to 1 PC",
  "Support in Discord",
];

export const TIERS: Tier[] = [
  {
    id: "day",
    name: "1 Day",
    price: 3,
    duration: "24 hours from key creation",
    includes: BASE_INCLUDES,
  },
  {
    id: "week",
    name: "1 Week",
    price: 10,
    duration: "7 days from key creation",
    includes: BASE_INCLUDES,
  },
  {
    id: "month",
    name: "1 Month",
    price: 25,
    duration: "30 days from key creation",
    featured: true,
    includes: BASE_INCLUDES,
  },
];

export type FeatureIconName = "esp" | "aim" | "skins" | "overlay" | "streamer" | "speed";

export interface FeatureItem {
  id: string;
  title: string;
  line: string;
  tag: string;
  icon: FeatureIconName;
  shot?: string;
}

export const FEATURES: FeatureItem[] = [
  {
    id: "esp",
    title: "ESP",
    line: "Boxes, names, bones, snaplines and radar.",
    tag: "Boxes · Names · Bones · Snaplines · Radar",
    icon: "esp",
    shot: "/images/esp-skeleton.jpg",
  },
  {
    id: "aim",
    title: "Aim",
    line: "Native aim assist pulled to the head. Aim Delay slider.",
    tag: "One Aim Mode · Aim Delay",
    icon: "aim",
  },
  {
    id: "lobby-skins",
    title: "Lobby Skins",
    line: "Any outfit and weapon skin. Per-skin reset.",
    tag: "Outfit · Weapon Skin · Per-skin Reset",
    icon: "skins",
    shot: "/images/lobby-skin.jpg",
  },
  {
    id: "streamer-mode",
    title: "Streamer Mode",
    line: "Overlay stays on your screen. Stays out of recordings.",
    tag: "On Screen · Out Of Recordings",
    icon: "streamer",
  },
  {
    id: "speed",
    title: "Speed",
    line: "Movement only.",
    tag: "Movement",
    icon: "speed",
  },
  {
    id: "dark-overlay",
    title: "Dark Overlay",
    line: "Clean dark menu. Press INSERT to open.",
    tag: "Menu · Overlay",
    icon: "overlay",
  },
];

export interface Shot {
  src: string;
  width: number;
  height: number;
  cap: string;
  tag: string;
  alt: string;
  span: string;
}

export const SHOTS: Shot[] = [
  {
    src: "/images/esp-skeleton.jpg",
    width: 1200,
    height: 693,
    cap: "Box · Name · Skeleton",
    tag: "ESP",
    alt: "Malice ESP showing a corner box, player name, health bar and skeleton on a Free Fire enemy",
    span: "lg:col-span-7",
  },
  {
    src: "/images/lobby-skin.jpg",
    width: 1040,
    height: 604,
    cap: "Golden outfit",
    tag: "Lobby",
    alt: "Free Fire lobby character wearing a golden outfit applied by the Malice lobby skin changer",
    span: "lg:col-span-5",
  },
  {
    src: "/images/aim-assist.jpg",
    width: 1100,
    height: 632,
    cap: "Training range",
    tag: "Aim",
    alt: "Malice aim assist view in the training room",
    span: "lg:col-span-5",
  },
  {
    src: "/images/esp-boxes.jpg",
    width: 1024,
    height: 576,
    cap: "Boxes · Health bar",
    tag: "ESP",
    alt: "Close range Malice ESP with corner boxes, health bar and skeleton on an enemy",
    span: "lg:col-span-7",
  },
  {
    src: "/images/esp-skeleton-spectate.jpg",
    width: 1044,
    height: 602,
    cap: "Skeleton tracking",
    tag: "ESP",
    alt: "Malice skeleton ESP and name tag on an enemy while spectating in Free Fire",
    span: "lg:col-span-6",
  },
  {
    src: "/images/esp-closeup.jpg",
    width: 1024,
    height: 576,
    cap: "Long range tracking",
    tag: "ESP",
    alt: "Malice ESP tracking an enemy across the map with skeleton lines and a name tag",
    span: "lg:col-span-6",
  },
];

export interface FaqItem {
  question: string;
  answer: string;
}

export const FAQS: FaqItem[] = [
  {
    question: "What is Malice?",
    answer:
      "A PC panel for Free Fire with ESP, Aim, Lobby Skins, Dark Overlay, Streamer Mode and Speed.",
  },
  {
    question: "What do I get with every plan?",
    answer: "Every Malice feature, a key delivered in Discord, and ticket support.",
  },
  {
    question: "How do I buy a key?",
    answer: "Join the Malice Discord, open a ticket, and pick 1 Day, 1 Week or 1 Month.",
  },
  {
    question: "Which emulators work with Malice?",
    answer: "BlueStacks N32 and MSI App Player 1 on Windows 10 or 11.",
  },
  {
    question: "What does the ESP show?",
    answer: "Boxes, names, bones, snaplines and radar.",
  },
  {
    question: "How does Aim work?",
    answer:
      "One aim mode. Native aim assist pulled to the head, with an Aim Delay slider.",
  },
  {
    question: "How do I open the menu?",
    answer: "Press INSERT in game to open or hide the panel.",
  },
  {
    question: "What does Streamer Mode do?",
    answer: "The overlay stays on your screen and stays out of recordings.",
  },
  {
    question: "Where do I get my key and download?",
    answer: "Both arrive in your Discord ticket.",
  },
];

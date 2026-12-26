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
  "Every Skully feature",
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

export type FeatureIconName = "esp" | "aim" | "skins" | "guest" | "hide" | "overlay";

export interface FeatureItem {
  id: string;
  title: string;
  line: string;
  tag: string;
  icon: FeatureIconName;
  art?: "esp" | "aim";
}

export const FEATURES: FeatureItem[] = [
  {
    id: "esp",
    title: "ESP",
    line: "Boxes, names, bones and snaplines.",
    tag: "Box · Name · Bone · Snap",
    icon: "esp",
    art: "esp",
  },
  {
    id: "aimbot",
    title: "Aimbot",
    line: "Aim Assist and Mouse aim.",
    tag: "Aim Assist · Mouse Aim",
    icon: "aim",
    art: "aim",
  },
  {
    id: "lobby-skins",
    title: "Lobby Skins",
    line: "Any outfit and weapon skin in your lobby.",
    tag: "Outfit · Weapon Skin",
    icon: "skins",
  },
  {
    id: "guest-reset",
    title: "Guest Reset",
    line: "Fresh guest, Veteran picked, no tutorial.",
    tag: "Fresh Guest · Veteran",
    icon: "guest",
  },
  {
    id: "hide-emulator",
    title: "Hide Emulator",
    line: "Clears the emulator flag on your player.",
    tag: "Clean Player Info",
    icon: "hide",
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
    alt: "Skully ESP showing a corner box, player name, health bar and skeleton on a Free Fire enemy",
    span: "lg:col-span-7",
  },
  {
    src: "/images/lobby-skin.jpg",
    width: 1040,
    height: 604,
    cap: "Golden outfit",
    tag: "Lobby",
    alt: "Free Fire lobby character wearing a golden outfit applied by the Skully lobby skin changer",
    span: "lg:col-span-5",
  },
  {
    src: "/images/aim-assist.jpg",
    width: 1100,
    height: 632,
    cap: "FOV · Target lock",
    tag: "Aimbot",
    alt: "Skully aimbot view in the training room with an FOV circle and target lock",
    span: "lg:col-span-5",
  },
  {
    src: "/images/esp-boxes.jpg",
    width: 1024,
    height: 576,
    cap: "Boxes · Health bar",
    tag: "ESP",
    alt: "Close range Skully ESP with corner boxes, health bar and skeleton on an enemy",
    span: "lg:col-span-7",
  },
  {
    src: "/images/esp-skeleton-spectate.jpg",
    width: 1044,
    height: 602,
    cap: "Skeleton tracking",
    tag: "ESP",
    alt: "Skully skeleton ESP and name tag on an enemy while spectating in Free Fire",
    span: "lg:col-span-6",
  },
  {
    src: "/images/esp-closeup.jpg",
    width: 1024,
    height: 576,
    cap: "Long range tracking",
    tag: "ESP",
    alt: "Skully ESP tracking an enemy across the map with skeleton lines and a name tag",
    span: "lg:col-span-6",
  },
];

export interface FaqItem {
  question: string;
  answer: string;
}

export const FAQS: FaqItem[] = [
  {
    question: "What is Skully?",
    answer: "A PC panel for Free Fire with ESP, aimbot, lobby skins and more.",
  },
  {
    question: "What do I get with every plan?",
    answer: "Every Skully feature, a key delivered in Discord, and ticket support.",
  },
  {
    question: "How do I buy a key?",
    answer: "Join the Skully Discord, open a ticket, and pick 1 Day, 1 Week or 1 Month.",
  },
  {
    question: "Which emulators work with Skully?",
    answer: "BlueStacks N32 and MSI App Player 1 on Windows 10 or 11.",
  },
  {
    question: "What does the ESP show?",
    answer: "Boxes, player names, bones and snaplines on enemies.",
  },
  {
    question: "Which aim modes are included?",
    answer: "Aim Assist and Mouse aim, with adjustable FOV and smoothing.",
  },
  {
    question: "How do I open the menu?",
    answer: "Press INSERT in game to open or hide the panel.",
  },
  {
    question: "Where do I get my key and download?",
    answer: "Both arrive in your Discord ticket.",
  },
];

export const DISCORD_INVITE = "https://discord.gg/Ygv4efbGFy";
export const TERMS_PATH = "/terms";

export const NAV_LINKS = [
  { label: "Features", href: "#features" },
  { label: "Screenshots", href: "#screenshots" },
  { label: "Pricing", href: "#pricing" },
  { label: "Setup", href: "#setup" },
  { label: "FAQ", href: "#faq" },
] as const;

export const SPEC_STRIP = [
  "Aim Assist",
  "Mouse aim",
  "ESP boxes",
  "Bones",
  "Snaplines",
  "Lobby skins",
  "Guest Reset",
  "Hide Emulator",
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

export const BUY_STEPS = [
  {
    title: "Join the Discord",
    body: "Use the invite link on this page. Every order, key, and download lives there.",
  },
  {
    title: "Open a ticket",
    body: "Tell us which tier you want: 1 Day, 1 Week, or 1 Month.",
  },
  {
    title: "Pick a tier and pay",
    body: "Prices are $3, $10, or $25. Payment is handled inside the ticket.",
  },
  {
    title: "Get your key",
    body: "Your SKLY key and the download link arrive in the same ticket.",
  },
];

export interface SetupStep {
  title: string;
  body: string;
  code?: string;
}

export const SETUP_STEPS: SetupStep[] = [
  {
    title: "Download from your ticket",
    body: "Your build comes from the Discord ticket. There is no public download link on this page.",
  },
  {
    title: "Extract the folder",
    body: "Keep the files together so the panel can find the reader: SkullyPanel.exe, SkullyReader_v9.dll, SkullyProbe.exe, assets, and catalog.tsv.",
  },
  {
    title: "Start your emulator",
    body: "Open BlueStacks N32 or MSI App Player 1 (Nougat 32-bit) and start Free Fire. If the emulator is closed, the loader can start MSI App Player 1 for you.",
  },
  {
    title: "Run SkullyPanel.exe",
    body: "Double-click SkullyPanel.exe. The login window opens in the center of your screen at a normal size.",
    code: "SkullyPanel.exe",
  },
  {
    title: "Enter your key",
    body: "Paste your key and press Login. The panel checks it against the license server and shows your remaining time. Invalid, expired, or other-PC keys are refused.",
    code: "SKLY-XXXXX-XXXXX-XXXXX",
  },
  {
    title: "Open the menu in game",
    body: "The reader attaches and the panel opens. Press INSERT to open or hide the menu. ESC closes it.",
    code: "INSERT",
  },
];

export interface FaqItem {
  question: string;
  answer: string;
}

export const FAQS: FaqItem[] = [
  {
    question: "How do I buy a key?",
    answer:
      "Join the Skully Discord, open a ticket, pick a tier, and pay in the ticket. Your key and your download link arrive in the same place.",
  },
  {
    question: "How long do keys last?",
    answer:
      "1 Day runs 24 hours, 1 Week runs 7 days, and 1 Month runs 30 days. Time starts when the key is created, not on first login. The login window shows what is left.",
  },
  {
    question: "Which emulator does Skully support?",
    answer:
      "BlueStacks N32 (Nougat 32-bit) and MSI App Player 1 on Windows 10 or 11, 64-bit. Guest Reset works on Nougat32 only.",
  },
  {
    question: "What does bound to 1 PC mean?",
    answer:
      "The first PC that validates a key is saved as its hardware ID. A different PC gets refused when it tries to use the same key.",
  },
  {
    question: "Will other players see my lobby skins?",
    answer:
      "No. The skin changer only changes how your outfit and weapon skin render on your screen. It does not add items to your account or inventory.",
  },
  {
    question: "What does Guest Reset do?",
    answer:
      "It logs out, clears the current guest, and creates a fresh guest that picks Veteran so you skip the tutorial. Use it in the lobby or on the login screen, not in a match. Link your old guest to Google first if you want to keep it.",
  },
  {
    question: "What happens after a Free Fire update?",
    answer:
      "Game updates can move memory offsets, so the panel may fail to attach until the build is updated. Check the Discord for the current status before you update or buy.",
  },
  {
    question: "Is using Skully risky?",
    answer:
      "Yes. Any cheat can put your account at risk. Skully makes no promise that your account stays safe or unbanned. Use it on an account you can afford to lose. Sales are final, as described in the Terms of Use.",
  },
];

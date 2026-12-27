import type { FeatureIconName } from "@/lib/site-data";

export function DiscordIcon({ className = "h-4 w-4" }: { className?: string }) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 24 24"
      fill="currentColor"
      className={className}
    >
      <path d="M20.317 4.37a19.79 19.79 0 0 0-4.885-1.515.074.074 0 0 0-.079.037c-.21.375-.444.865-.608 1.25a18.27 18.27 0 0 0-5.487 0 12.64 12.64 0 0 0-.617-1.25.077.077 0 0 0-.079-.037A19.736 19.736 0 0 0 3.677 4.37a.07.07 0 0 0-.032.027C.533 9.046-.32 13.58.099 18.058a.082.082 0 0 0 .031.056 19.9 19.9 0 0 0 5.993 3.03.078.078 0 0 0 .084-.028 14.09 14.09 0 0 0 1.226-1.994.076.076 0 0 0-.041-.106 13.107 13.107 0 0 1-1.872-.892.077.077 0 0 1-.008-.128 10.2 10.2 0 0 0 .372-.292.074.074 0 0 1 .077-.01c3.928 1.793 8.18 1.793 12.062 0a.074.074 0 0 1 .078.01c.12.098.246.198.373.292a.077.077 0 0 1-.006.127 12.299 12.299 0 0 1-1.873.892.077.077 0 0 0-.041.107c.36.698.772 1.363 1.225 1.993a.076.076 0 0 0 .084.028 19.839 19.839 0 0 0 6.002-3.03.077.077 0 0 0 .032-.055c.5-5.177-.838-9.674-3.549-13.66a.061.061 0 0 0-.031-.029ZM8.02 15.331c-1.183 0-2.157-1.085-2.157-2.419 0-1.333.956-2.419 2.157-2.419 1.21 0 2.176 1.096 2.157 2.42 0 1.333-.956 2.418-2.157 2.418Zm7.975 0c-1.183 0-2.157-1.085-2.157-2.419 0-1.333.955-2.419 2.157-2.419 1.21 0 2.176 1.096 2.157 2.42 0 1.333-.946 2.418-2.157 2.418Z" />
    </svg>
  );
}

export function CheckIcon({ className = "h-4 w-4" }: { className?: string }) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 16 16"
      fill="none"
      className={className}
    >
      <path
        d="M3 8.5l3.2 3.2L13 4.8"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function FeatureIcon({
  name,
  className = "h-5 w-5",
}: {
  name: FeatureIconName;
  className?: string;
}) {
  const common = {
    "aria-hidden": true,
    viewBox: "0 0 24 24",
    fill: "none",
    stroke: "currentColor",
    strokeWidth: 1.7,
    strokeLinecap: "round" as const,
    strokeLinejoin: "round" as const,
    className,
  };

  switch (name) {
    case "esp":
      return (
        <svg {...common}>
          <path d="M2.2 12S6 5.6 12 5.6 21.8 12 21.8 12 18 18.4 12 18.4 2.2 12 2.2 12Z" />
          <circle cx="12" cy="12" r="2.9" />
        </svg>
      );
    case "aim":
      return (
        <svg {...common}>
          <circle cx="12" cy="12" r="6.4" />
          <path d="M12 2.2v4M12 17.8v4M2.2 12h4M17.8 12h4" />
          <circle cx="12" cy="12" r="1" fill="currentColor" stroke="none" />
        </svg>
      );
    case "skins":
      return (
        <svg {...common}>
          <path d="M9 4 4 6.6l1.5 3.9L8 9.4V20h8V9.4l2.5 1.1L20 6.6 15 4a3 3 0 0 1-6 0Z" />
        </svg>
      );
    case "guest":
      return (
        <svg {...common}>
          <path d="M4.2 12a7.8 7.8 0 0 1 13.3-5.5M19.8 12a7.8 7.8 0 0 1-13.3 5.5" />
          <path d="M17.6 3.2v3.6h-3.6M6.4 20.8v-3.6h3.6" />
        </svg>
      );
    case "hide":
      return (
        <svg {...common}>
          <rect x="3" y="4" width="18" height="12" rx="1.5" />
          <path d="M8 20h8M12 16v4M4 3l16 15" />
        </svg>
      );
    case "overlay":
      return (
        <svg {...common}>
          <path d="M12 3l9 5-9 5-9-5 9-5Z" />
          <path d="M3 12.4l9 5 9-5M3 16.2l9 5 9-5" />
        </svg>
      );
  }
}

const STAR_POINTS =
  "89,0 37.87906083296276,15.690020726968681 69.19657490344365,59.275767123929086 15.690020726968683,37.87906083296276 5.449678256205722e-15,89 -15.69002072696868,37.87906083296276 -62.932503525602726,62.93250352560273 -37.87906083296276,15.690020726968685 -89,1.0899356512411444e-14 -37.87906083296276,-15.690020726968676 -62.93250352560274,-62.932503525602726 -15.690020726968704,-37.87906083296275 -1.6349034768617164e-14,-89 15.69002072696869,-37.87906083296275 62.93250352560271,-62.93250352560274 37.87906083296275,-15.690020726968706";

export function MarkGlyph({ className = "h-3 w-3" }: { className?: string }) {
  return (
    <svg aria-hidden="true" viewBox="-110 -110 220 220" fill="currentColor" className={className}>
      <polygon points={STAR_POINTS} />
    </svg>
  );
}

export function EspDiagram({ className = "h-auto w-full" }: { className?: string }) {
  return (
    <svg aria-hidden="true" viewBox="0 0 180 150" fill="none" className={className}>
      <path
        d="M0 30h180M0 74h180M0 118h180M45 0v150M135 0v150"
        stroke="rgba(244,241,234,0.06)"
        strokeWidth="1"
      />
      <path
        d="M7 143 54 88"
        stroke="#ff4a58"
        strokeOpacity="0.7"
        strokeWidth="1.2"
        strokeDasharray="4 3"
      />
      <rect x="47" y="34" width="3" height="104" fill="rgba(244,241,234,0.14)" />
      <rect x="47" y="48" width="3" height="90" fill="#ff4a58" />
      <rect x="63" y="9" width="52" height="6" rx="1" fill="#ff4a58" fillOpacity="0.9" />
      <rect x="119" y="9" width="16" height="6" rx="1" fill="rgba(244,241,234,0.28)" />
      <path
        d="M58 38V26h14M114 26h14v12M128 124v14h-14M72 138H58v-14"
        stroke="#ff4a58"
        strokeWidth="1.7"
      />
      <circle cx="93" cy="43" r="8" stroke="#f4f1ea" strokeWidth="1.6" />
      <path
        d="M93 51v41M93 58 74 68M93 58l19 10M74 68l-7 19M112 68l7 19M93 92l-11 20M93 92l11 20M82 112l-4 23M104 112l4 23"
        stroke="#f4f1ea"
        strokeWidth="1.5"
        strokeLinecap="round"
      />
      <circle cx="93" cy="43" r="13" stroke="#ff4a58" strokeOpacity="0.5" strokeWidth="1" strokeDasharray="2 3" />
    </svg>
  );
}

export function AimDiagram({ className = "h-auto w-full" }: { className?: string }) {
  return (
    <svg aria-hidden="true" viewBox="0 0 180 150" fill="none" className={className}>
      <circle cx="90" cy="78" r="54" stroke="#ff4a58" strokeOpacity="0.65" strokeWidth="1.4" />
      <circle cx="90" cy="78" r="17" stroke="rgba(244,241,234,0.28)" strokeWidth="1" />
      <path
        d="M90 12v20M90 124v14M24 78h20M136 78h20"
        stroke="rgba(244,241,234,0.72)"
        strokeWidth="1.5"
        strokeLinecap="round"
      />
      <path d="M90 78 116 56" stroke="#ff4a58" strokeWidth="1.4" strokeDasharray="4 3" />
      <circle cx="116" cy="56" r="8" stroke="#f4f1ea" strokeWidth="1.5" />
      <circle cx="116" cy="56" r="2.4" fill="#ff4a58" />
      <path d="M110 50l-5-5M122 50l5-5M110 62l-5 5M122 62l5 5" stroke="rgba(244,241,234,0.55)" strokeWidth="1.2" strokeLinecap="round" />
      <circle cx="90" cy="78" r="2.6" fill="#ff4a58" />
    </svg>
  );
}

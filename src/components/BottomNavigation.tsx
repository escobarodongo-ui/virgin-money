import type { TabId } from "../types";

const items: { id: TabId; label: string }[] = [
  { id: "home", label: "Home" },
  { id: "accounts", label: "Accounts" },
  { id: "card", label: "Pay" },
  { id: "rewards", label: "Rewards" },
  { id: "profile", label: "Profile" },
];

const inactive = "#3a3a3c";
const active = "#e02009";

export function BottomNavigation({ tab, onChange }: { tab: TabId; onChange: (tab: TabId) => void }) {
  return (
    <nav
      aria-label="Primary"
      className="absolute inset-x-0 bottom-0 z-30 grid grid-cols-5 border-t border-[#ececef] bg-white pt-1.5 pb-[max(8px,env(safe-area-inset-bottom))]"
    >
      {items.map((item) => {
        const on = tab === item.id;
        return (
          <button
            key={item.id}
            type="button"
            aria-label={item.label}
            aria-current={on ? "page" : undefined}
            onClick={() => onChange(item.id)}
            className="flex flex-col items-center gap-0.5 py-1"
          >
            <NavIcon id={item.id} active={on} />
            <span className="text-[11px] leading-none font-medium" style={{ color: on ? active : inactive }}>
              {item.label}
            </span>
          </button>
        );
      })}
    </nav>
  );
}

function NavIcon({ id, active: on }: { id: TabId; active: boolean }) {
  const color = on ? active : inactive;
  const common = {
    width: 26,
    height: 26,
    viewBox: "0 0 24 24",
    fill: "none" as const,
    stroke: color,
    strokeWidth: 1.7,
    strokeLinecap: "round" as const,
    strokeLinejoin: "round" as const,
    "aria-hidden": true as const,
  };
  if (id === "home") {
    return (
      <svg {...common}>
        <path d="M5 19.7V11.1L12 4.6 19 11.1V19.7h-4.6v-5.1a2.4 2.4 0 0 0-4.8 0v5.1H5Z" />
      </svg>
    );
  }
  if (id === "accounts") {
    if (on) {
      return (
        <svg width="26" height="26" viewBox="0 0 24 28" aria-hidden="true">
          <rect x="2.6" y="1.4" width="16.6" height="25.2" rx="3.6" fill={active} />
          <rect x="15.35" y="10.9" width="3.2" height="6.2" rx="1.55" fill="#fff" />
        </svg>
      );
    }
    return (
      <svg width="26" height="26" viewBox="0 0 24 28" aria-hidden="true" fill="none" stroke={inactive} strokeWidth="1.7">
        <rect x="4" y="2.2" width="14" height="23.6" rx="3.4" />
        <rect x="14.6" y="10.6" width="4.2" height="6.8" rx="2" />
      </svg>
    );
  }
  if (id === "card") {
    return (
      <svg {...common} strokeWidth={1.45}>
        <path d="M6.4 10.4A6.6 6.6 0 0 1 16.2 6.8" />
        <path d="M14.2 4.4 17.4 6.6 14.4 8.6" />
        <path d="M17.6 13.6A6.6 6.6 0 0 1 7.8 17.2" />
        <path d="M9.8 19.6 6.6 17.4 9.6 15.4" />
        <path d="M12 9.1v5.8" />
        <path d="M13.45 10c-.1-.55-.6-.95-1.45-.95s-1.35.4-1.35.95.55.8 1.35.95 1.35.4 1.35.95-.55 1-1.35 1-1.35-.35-1.45-.9" />
      </svg>
    );
  }
  if (id === "rewards") {
    return (
      <svg {...common}>
        <path d="M12 8.1C10.2 5.4 7.1 5.8 7.5 7.6 7.9 8.8 10.4 8.4 12 8.1" />
        <path d="M12 8.1C13.8 5.4 16.9 5.8 16.5 7.6 16.1 8.8 13.6 8.4 12 8.1" />
        <path d="M12 5.1v3" />
        <rect x="4.5" y="8.2" width="15" height="11.2" rx="1.3" />
        <path d="M4.5 11.5h15" />
        <path d="M12 8.2v11.2" />
      </svg>
    );
  }
  return (
    <svg {...common}>
      <circle cx="12" cy="12" r="8" />
      <ellipse cx="12" cy="9.7" rx="2.35" ry="2.9" />
      <path d="M8.15 16.7c.55-1.7 1.95-2.65 3.85-2.65s3.3.95 3.85 2.65" />
    </svg>
  );
}

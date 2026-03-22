import { NavLink } from "react-router-dom";

const coreItems = [
  { label: "Dashboard", icon: "◻", to: "/" },
  { label: "Getting started", icon: "☐", to: "/getting-started" },
  { label: "Integrate Shen AI", icon: "⬡", to: "/integrations" },
  { label: "Marketplace", icon: "⊞", to: "/marketplace" },
  { label: "Playground", icon: "▷", to: "/playground" },
  { label: "Analytics", icon: "◈", to: "/analytics" },
  { label: "Custom events", icon: "⚡", to: "/custom-events" },
];

const manageItems = [
  { label: "SDK keys", icon: "⚿", to: "/sdk-keys" },
  { label: "Team", icon: "◎", to: "/team" },
  { label: "Support", icon: "✉", to: "/support" },
  { label: "Settings", icon: "⚙", to: "/settings" },
  { label: "Billing", icon: "◇", to: "/billing" },
];

const moreItems = [
  { label: "What's new", icon: "✦", to: "/changelog" },
  { label: "Refer & earn", icon: "♦", to: "/referral" },
  { label: "Developers", icon: "↗", to: "https://developer.shen.ai/", external: true },
];

interface SidebarSectionProps {
  label: string;
  items: typeof coreItems;
}

function SidebarSection({ label, items }: SidebarSectionProps) {
  return (
    <div className="mb-2">
      <div className="text-[10px] uppercase tracking-[2px] text-sidebar-muted px-4 pt-6 pb-2 font-medium">{label}</div>
      {items.map((item) =>
        "external" in item && item.external ? (
          <a key={item.to} href={item.to} target="_blank" rel="noopener noreferrer"
            className="flex items-center gap-3 mx-2 px-3 py-2 rounded-lg text-[13px] font-medium cursor-pointer transition-all duration-150 text-sidebar-foreground hover:text-white hover:bg-sidebar-accent/50">
            <span className="text-[12px] w-4 text-center opacity-60">{item.icon}</span>
            <span>{item.label}</span>
          </a>
        ) : (
          <NavLink key={item.to} to={item.to} end={item.to === "/"}
            className={({ isActive }) =>
              `flex items-center gap-3 mx-2 px-3 py-2 rounded-lg text-[13px] font-medium cursor-pointer transition-all duration-150 ${isActive ? "bg-sidebar-accent text-white" : "text-sidebar-foreground hover:text-white hover:bg-sidebar-accent/50"}`
            }>
            <span className="text-[12px] w-4 text-center opacity-60">{item.icon}</span>
            <span>{item.label}</span>
          </NavLink>
        )
      )}
    </div>
  );
}

export default function ShenSidebar() {
  return (
    <aside className="w-[240px] bg-sidebar flex flex-col shrink-0 fixed top-0 left-0 h-screen overflow-y-auto z-50">
      <div className="px-5 pt-6 pb-5">
        <div className="flex items-center gap-2">
          <span className="text-sidebar-primary text-lg font-mono">'</span>
          <span className="text-white font-bold text-[15px] tracking-[-0.3px]">Shen AI</span>
        </div>
      </div>
      <nav className="flex-1">
        <SidebarSection label="core" items={coreItems} />
        <SidebarSection label="manage" items={manageItems} />
        <SidebarSection label="more" items={moreItems} />
      </nav>
      <div className="mx-3 mb-4 p-4 bg-sidebar-accent rounded-xl">
        <div className="flex items-center justify-between mb-2">
          <span className="text-white font-bold text-xs">Core plan</span>
          <span className="bg-sidebar-primary text-sidebar-primary-foreground shen-tag">active</span>
        </div>
        <div className="h-1 bg-sidebar-border rounded-full overflow-hidden mb-2">
          <div className="h-full bg-sidebar-primary rounded-full w-0" />
        </div>
        <div className="text-sidebar-muted text-[11px] mb-2">500 scans remaining</div>
        <a href="/billing" className="text-sidebar-primary font-semibold text-[11px] hover:underline">Manage plan →</a>
      </div>
    </aside>
  );
}

import { useState } from "react";

const weekStats = [
  { label: "Total scans", value: "286" },
  { label: "Success rate", value: "97.2%" },
  { label: "Avg scan time", value: "28s" },
];

type UserState = "new" | "active" | "near-limit";

export default function Dashboard() {
  const [userState, setUserState] = useState<UserState>("new");
  const trialDaysLeft = 24;

  return (
    <div>
      <div className="flex items-center gap-2 mb-8">
        <span className="shen-label mr-2">Preview:</span>
        {(["new", "active", "near-limit"] as const).map((s) => (
          <button key={s} onClick={() => setUserState(s)}
            className={`text-[12px] px-3.5 py-1.5 rounded-xl border cursor-pointer transition-all duration-200 font-medium ${userState === s ? "bg-foreground border-foreground text-background" : "bg-card border-border text-muted-foreground hover:text-foreground hover:border-foreground/30"}`}>
            {s}
          </button>
        ))}
      </div>

      {userState === "new" && (
        <div className="bg-primary/10 border border-primary/20 rounded-xl p-4 mb-5 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <span className="shen-tag bg-primary text-primary-foreground">Trial</span>
            <span className="text-[13px]">Your trial ends in <strong>{trialDaysLeft} days</strong></span>
          </div>
          <a href="/billing" className="text-[12px] font-semibold hover:underline" style={{ color: "#2f981e" }}>Upgrade to paid plan →</a>
        </div>
      )}

      {userState === "new" && (
        <div className="shen-card p-7 mb-7">
          <h2 className="text-xl font-bold tracking-[-0.5px] mb-2">Welcome to Shen AI</h2>
          <p className="text-muted-foreground text-[14px] mb-6 leading-relaxed max-w-lg">
            Configure your health monitoring integration in the Playground, then go live with your SDK key.
          </p>
          <div className="flex items-center gap-3 flex-wrap">
            <a href="/playground" className="shen-btn font-semibold text-primary-foreground hover:brightness-105 active:scale-[0.98]" style={{ backgroundColor: "#c7ffbe" }}>Open playground</a>
            <a href="/sdk-keys" className="shen-btn-outline">Get SDK key</a>
          </div>
        </div>
      )}
      {userState === "active" && (
        <div className="shen-card p-7 mb-7">
          <div className="flex items-center gap-2 mb-2">
            <span className="w-2 h-2 rounded-full bg-success animate-pulse-dot" />
            <span className="text-[12px] text-success font-semibold">Live</span>
          </div>
          <h2 className="text-xl font-bold tracking-[-0.5px] mb-2">Welcome to Shen AI</h2>
          <p className="text-muted-foreground text-[14px] mb-6 leading-relaxed max-w-lg">
            Everything running normally. SDK connected, no errors in the last 24h.
          </p>
          <div className="flex items-center gap-3 flex-wrap">
            <a href="/analytics" className="shen-btn font-semibold text-primary-foreground hover:brightness-105 active:scale-[0.98]" style={{ backgroundColor: "#c7ffbe" }}>View analytics</a>
          </div>
        </div>
      )}
      {userState === "near-limit" && (
        <div className="border border-warning/40 rounded-xl p-7 mb-7 bg-warning/5 shadow-sm">
          <h2 className="text-xl font-bold tracking-[-0.5px] mb-2">8 scans remaining this month</h2>
          <p className="text-muted-foreground text-[14px] mb-6 leading-relaxed max-w-lg">
            You've used 492 of 500 scans. Add more scans or upgrade to avoid interruption.
          </p>
          <div className="flex items-center gap-3 flex-wrap">
            <a href="/billing" className="shen-btn bg-warning text-warning-foreground hover:brightness-105 active:scale-[0.98]">Manage plan</a>
          </div>
        </div>
      )}

      <div className="grid grid-cols-3 gap-4 mb-7">
        <div className="shen-card p-5">
          <div className="shen-label mb-3">scans last 30 days</div>
          <div className="shen-metric">{userState === "new" ? "0" : "1,247"}</div>
          <div className="text-[12px] text-muted-foreground mt-1.5">{userState === "new" ? "Configure in playground" : "+18% from last month"}</div>
        </div>
        <div className="shen-card p-5">
          <div className="shen-label mb-3">remaining</div>
          <div className="shen-metric">{userState === "near-limit" ? "8" : "500"}</div>
          <div className="h-1.5 bg-muted rounded-full mt-3 overflow-hidden">
            <div className={`h-full rounded-full transition-all duration-700 ${userState === "near-limit" ? "bg-warning" : "bg-primary"}`}
              style={{ width: userState === "near-limit" ? "98%" : "0%" }} />
          </div>
          <div className="text-[12px] text-muted-foreground mt-2">{userState === "near-limit" ? "492 of 500" : "0 of 500"}</div>
        </div>
        <div className="shen-card p-5">
          <div className="shen-label mb-3">plan</div>
          <div className="shen-metric">{userState === "new" ? "TRIAL" : "CORE"}</div>
          <a href="/billing" className="text-[12px] font-semibold hover:underline mt-1.5 inline-block" style={{ color: "#2f981e" }}>Manage plan →</a>
        </div>
      </div>

      <div className="grid grid-cols-[1.4fr_1fr] gap-5">
        <div className="space-y-5">
          <div className="shen-card p-6">
            <div className="shen-card-header">Last 7 days</div>
            {weekStats.map((s) => (
              <div key={s.label} className="flex justify-between py-2 text-[14px]">
                <span className="text-muted-foreground">{s.label}</span>
                <span className="font-semibold">{s.value}</span>
              </div>
            ))}
            <a href="/analytics" className="text-[12px] font-semibold hover:underline mt-3 inline-block" style={{ color: "#2f981e" }}>Full analytics →</a>
          </div>
        </div>
        <div className="space-y-5">
          <div className="shen-card p-6">
            <div className="shen-card-header">Invite your team</div>
            <p className="text-[14px] text-muted-foreground mb-4 leading-relaxed">Share access with your CTO or dev team.</p>
            <div className="flex gap-2">
              <input type="email" placeholder="email@company.com" className="shen-input flex-1" />
              <button className="shen-btn-outline">Invite</button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

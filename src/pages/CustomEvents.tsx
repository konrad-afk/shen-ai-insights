import { useState } from "react";

const sampleEvents = [
  { name: "scan_completed", count: 1243, lastSeen: "2 min ago", status: "active" },
  { name: "user_onboarded", count: 892, lastSeen: "15 min ago", status: "active" },
  { name: "consent_granted", count: 764, lastSeen: "1 hour ago", status: "active" },
  { name: "measurement_error", count: 38, lastSeen: "3 hours ago", status: "warning" },
  { name: "sdk_initialized", count: 2104, lastSeen: "1 min ago", status: "active" },
  { name: "session_timeout", count: 12, lastSeen: "1 day ago", status: "inactive" },
];

const statusStyles: Record<string, { label: string; cls: string }> = {
  active: { label: "Active", cls: "bg-success/15 text-success" },
  warning: { label: "Warning", cls: "bg-warning/15 text-warning" },
  inactive: { label: "Inactive", cls: "bg-muted text-muted-foreground" },
};

const codeSnippet = `// Send a custom event to Shen AI
shenai.trackEvent("your_event_name", {
  userId: "user_123",
  metadata: {
    source: "mobile_app",
    version: "3.2.0"
  }
});`;

export default function CustomEvents() {
  const [eventName, setEventName] = useState("");
  const [period, setPeriod] = useState("7d");

  const stats = [
    { label: "total events", value: "5,053", sub: "last 7 days" },
    { label: "unique events", value: "6", sub: "event types" },
    { label: "avg daily", value: "722", sub: "events / day" },
  ];

  return (
    <div>
      <div className="flex items-center justify-between mb-8">
        <div>
          <h2 className="text-xl font-bold tracking-[-0.5px] mb-2">Custom events</h2>
          <p className="text-muted-foreground text-[14px]">Track and monitor custom events sent from your SDK integration</p>
        </div>
        <div className="flex gap-1.5">
          {["7d", "30d", "90d"].map((p) => (
            <button key={p} onClick={() => setPeriod(p)}
              className={`text-[12px] px-3.5 py-1.5 rounded-xl border transition-all duration-200 font-medium ${p === period ? "bg-foreground border-foreground text-background" : "bg-card border-border text-muted-foreground hover:text-foreground hover:border-foreground/30"}`}>
              {p}
            </button>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-3 gap-4 mb-7">
        {stats.map((s) => (
          <div key={s.label} className="shen-card p-5">
            <div className="shen-label mb-3">{s.label}</div>
            <div className="shen-metric">{s.value}</div>
            <div className="text-[12px] text-muted-foreground mt-1.5">{s.sub}</div>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-[1.4fr_1fr] gap-5">
        <div className="shen-card p-6">
          <div className="flex items-center justify-between mb-5">
            <span className="shen-card-header mb-0">Event log</span>
            <span className="text-[12px] text-muted-foreground">{sampleEvents.length} events</span>
          </div>
          <table className="w-full">
            <thead>
              <tr>
                {["Event name", "Count", "Last seen", "Status"].map((h) => (
                  <th key={h} className="shen-table-th">{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {sampleEvents.map((e) => {
                const st = statusStyles[e.status];
                return (
                  <tr key={e.name} className="group hover:bg-muted/30 transition-colors">
                    <td className="shen-table-td"><span className="font-mono text-[13px] font-medium">{e.name}</span></td>
                    <td className="shen-table-td font-mono text-[13px] font-semibold">{e.count.toLocaleString()}</td>
                    <td className="shen-table-td text-[12px] text-muted-foreground">{e.lastSeen}</td>
                    <td className="shen-table-td"><span className={`shen-tag ${st.cls}`}>{st.label}</span></td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>

        <div className="space-y-5">
          <div className="shen-card p-6">
            <div className="shen-card-header">Send test event</div>
            <div className="space-y-3">
              <div>
                <label className="shen-label mb-1.5 block">Event name</label>
                <input type="text" value={eventName} onChange={(e) => setEventName(e.target.value)} placeholder="e.g. button_clicked" className="shen-input font-mono text-[13px]" />
              </div>
              <div>
                <label className="shen-label mb-1.5 block">Metadata (JSON)</label>
                <textarea rows={3} placeholder='{ "key": "value" }' className="shen-input font-mono text-[13px] resize-none" />
              </div>
              <button className="shen-btn-primary w-full">Send event</button>
            </div>
          </div>

          <div className="shen-card p-6">
            <div className="shen-card-header">Integration snippet</div>
            <pre className="bg-muted/50 border border-border rounded-xl p-4 text-[12px] font-mono leading-relaxed overflow-x-auto text-foreground">{codeSnippet}</pre>
            <p className="text-[11px] text-muted-foreground mt-3">
              See the <a href="https://developer.shen.ai/" target="_blank" rel="noopener noreferrer" className="text-primary font-semibold hover:underline">full documentation ↗</a> for advanced event tracking options.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

const dailyScans = [
  { day: "Mon", scans: 34, errors: 1 },
  { day: "Tue", scans: 52, errors: 2 },
  { day: "Wed", scans: 47, errors: 0 },
  { day: "Thu", scans: 61, errors: 3 },
  { day: "Fri", scans: 38, errors: 1 },
  { day: "Sat", scans: 28, errors: 0 },
  { day: "Sun", scans: 26, errors: 1 },
];
const maxScans = Math.max(...dailyScans.map((d) => d.scans));

export default function Analytics() {
  return (
    <div>
      <div className="flex items-center justify-between mb-8">
        <div>
          <h2 className="text-xl font-bold tracking-[-0.5px] mb-2">Analytics</h2>
          <p className="text-muted-foreground text-[14px]">Scan volume and performance metrics.</p>
        </div>
        <div className="flex gap-1.5">
          {["7d", "30d", "90d"].map((p) => (
            <button
              key={p}
              className={`text-[12px] px-3.5 py-1.5 rounded-xl border transition-all duration-200 font-medium ${
                p === "7d"
                  ? "bg-foreground border-foreground text-background"
                  : "bg-card border-border text-muted-foreground hover:text-foreground hover:border-foreground/30"
              }`}
            >
              {p}
            </button>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-3 gap-4 mb-7">
        {[
          { label: "total scans", value: "286", sub: "+18% vs last week" },
          { label: "success rate", value: "97.2%", sub: "8 errors this week" },
          { label: "avg scan time", value: "28s", sub: "-3s improvement" },
        ].map((m) => (
          <div key={m.label} className="shen-card p-5">
            <div className="shen-label mb-3">{m.label}</div>
            <div className="shen-metric">{m.value}</div>
            <div className="text-[12px] text-muted-foreground mt-1.5">{m.sub}</div>
          </div>
        ))}
      </div>

      <div className="shen-card p-6">
        <div className="shen-card-header">Scan volume — last 7 days</div>
        <div className="flex items-end gap-3.5 h-40">
          {dailyScans.map((d) => (
            <div key={d.day} className="flex-1 flex flex-col items-center gap-1">
              <div className="w-full flex flex-col items-center gap-0.5" style={{ height: "130px" }}>
                <div className="flex-1" />
                {d.errors > 0 && (
                  <div className="w-full bg-destructive/20 rounded-t-md" style={{ height: `${(d.errors / maxScans) * 100}%`, minHeight: "3px" }} />
                )}
                <div className="w-full bg-primary rounded-t-md" style={{ height: `${(d.scans / maxScans) * 100}%` }} />
              </div>
              <span className="text-[10px] text-muted-foreground mt-1 font-medium">{d.day}</span>
            </div>
          ))}
        </div>
        <div className="flex items-center gap-5 mt-5 text-[11px] text-muted-foreground">
          <span className="flex items-center gap-1.5"><span className="w-2.5 h-2.5 rounded bg-primary" /> Success</span>
          <span className="flex items-center gap-1.5"><span className="w-2.5 h-2.5 rounded bg-destructive/30" /> Errors</span>
        </div>
      </div>
    </div>
  );
}

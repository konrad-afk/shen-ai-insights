import { useState } from "react";

const sdkKeys = [
  { name: "Production", key: "sk-shen-prod-xxxx••••xxxx", id: "prod" },
  { name: "Sandbox", key: "sk-shen-test-xxxx••••xxxx", id: "test" },
  { name: "Development", key: "sk-shen-dev-xxxx••••xxxx", id: "dev" },
];

const configSections = [
  {
    title: "Controls",
    items: [
      { label: "Operating mode", value: "Positioning", options: ["Positioning", "Measure"], type: "toggle" },
      { label: "Precision mode", value: "Strict", options: ["Strict", "Relaxed"], type: "toggle" },
      { label: "Camera", value: "FACING_USER", options: ["FACING_USER", "FACING_ENVIRONMENT"], type: "select" },
      { label: "Screen", value: "MEASUREMENT", options: ["MEASUREMENT", "ONBOARDING", "RESULTS"], type: "select" },
      { label: "Language", value: "auto", options: ["auto", "en", "de", "pl", "es", "fr"], type: "select" },
      { label: "Measurement preset", value: "1 minute", options: ["30 seconds", "1 minute", "2 minutes"], type: "select" },
    ],
  },
];

const measurementResults = [
  { label: "Heart rate (10s)", value: "—", unit: "bpm" },
  { label: "Heart rate (4s)", value: "—", unit: "bpm" },
  { label: "Heart rate (real-time)", value: "—", unit: "bpm" },
  { label: "Cardiac stress (real-time)", value: "—", unit: "" },
  { label: "HRV SDNN (real-time)", value: "—", unit: "ms" },
  { label: "Parasympathetic activity", value: "—", unit: "%" },
  { label: "HRV lnRMSSD", value: "—", unit: "ms" },
  { label: "Systolic BP", value: "—", unit: "mmHg" },
  { label: "Breathing rate", value: "—", unit: "bpm" },
  { label: "Diastolic BP", value: "—", unit: "mmHg" },
  { label: "Age", value: "—", unit: "years" },
  { label: "Cardiac workload", value: "—", unit: "mmHg" },
  { label: "BMI classification", value: "—", unit: "" },
];

const sampleResults = [
  { label: "Heart rate (10s)", value: "72", unit: "bpm" },
  { label: "Heart rate (4s)", value: "74", unit: "bpm" },
  { label: "Heart rate (real-time)", value: "71", unit: "bpm" },
  { label: "Cardiac stress (real-time)", value: "Low", unit: "" },
  { label: "HRV SDNN (real-time)", value: "42", unit: "ms" },
  { label: "Parasympathetic activity", value: "62", unit: "%" },
  { label: "HRV lnRMSSD", value: "3.8", unit: "ms" },
  { label: "Systolic BP", value: "118", unit: "mmHg" },
  { label: "Breathing rate", value: "16", unit: "bpm" },
  { label: "Diastolic BP", value: "76", unit: "mmHg" },
  { label: "Age", value: "32", unit: "years" },
  { label: "Cardiac workload", value: "8496", unit: "mmHg" },
  { label: "BMI classification", value: "Normal", unit: "" },
];

export default function Playground() {
  const [scanning, setScanning] = useState(false);
  const [hasResult, setHasResult] = useState(false);
  const [selectedSdk, setSelectedSdk] = useState("prod");
  const [expandedSections, setExpandedSections] = useState<Record<string, boolean>>({ Controls: true });

  const handleScan = () => {
    setScanning(true);
    setHasResult(false);
    setTimeout(() => { setScanning(false); setHasResult(true); }, 3000);
  };

  const results = hasResult ? sampleResults : measurementResults;
  const toggleSection = (title: string) => setExpandedSections((prev) => ({ ...prev, [title]: !prev[title] }));
  const currentSdk = sdkKeys.find((k) => k.id === selectedSdk)!;

  return (
    <div>
      <h2 className="text-xl font-bold tracking-[-0.5px] mb-2">Playground</h2>
      <p className="text-muted-foreground text-[14px] mb-6 leading-relaxed">Configure and test Shen AI SDK in your browser.</p>

      {/* SDK selector */}
      <div className="shen-card p-4 mb-5">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-4">
            <div>
              <div className="shen-label mb-1">Active SDK key</div>
              <div className="flex items-center gap-2">
                <span className="text-[14px] font-semibold">{currentSdk.name}</span>
                <span className="font-mono text-[12px] text-muted-foreground">{currentSdk.key}</span>
              </div>
            </div>
          </div>
          <select value={selectedSdk} onChange={(e) => setSelectedSdk(e.target.value)} className="shen-input w-auto text-[13px]">
            {sdkKeys.map((k) => (
              <option key={k.id} value={k.id}>{k.name} ({k.id})</option>
            ))}
          </select>
        </div>
      </div>

      <div className="grid grid-cols-[280px_1fr_320px] gap-4">
        {/* Left panel */}
        <div className="space-y-3">
          {configSections.map((section) => (
            <div key={section.title} className="shen-card overflow-hidden">
              <button onClick={() => toggleSection(section.title)} className="w-full flex items-center justify-between p-4 text-[13px] font-semibold hover:bg-muted/30 transition-colors">
                <span>{section.title}</span>
                <span className="text-muted-foreground text-[11px]">{expandedSections[section.title] ? "▼" : "▶"}</span>
              </button>
              {expandedSections[section.title] && (
                <div className="px-4 pb-4 space-y-3">
                  {section.items.map((item) => (
                    <div key={item.label} className="flex items-center justify-between">
                      <span className="text-[12px] text-muted-foreground">{item.label}</span>
                      {item.type === "toggle" && item.options ? (
                        <div className="flex gap-1">
                          {item.options.map((opt) => (
                            <button key={opt} className={`text-[10px] px-2.5 py-1 rounded-lg font-medium transition-all ${opt === item.value ? "bg-primary text-primary-foreground" : "bg-muted text-muted-foreground hover:bg-muted/80"}`}>
                              {opt}
                            </button>
                          ))}
                        </div>
                      ) : item.type === "select" && item.options ? (
                        <select className="text-[11px] bg-muted border-none rounded-lg px-2 py-1 font-mono text-foreground">
                          {item.options.map((opt) => <option key={opt} value={opt}>{opt}</option>)}
                        </select>
                      ) : (
                        <span className="text-[12px] font-mono font-semibold">{item.value}</span>
                      )}
                    </div>
                  ))}
                </div>
              )}
            </div>
          ))}

          {["Environment", "Custom measurement config", "Color theme", "User interface settings", "Remote configuration"].map((title) => (
            <div key={title} className="shen-card">
              <button onClick={() => toggleSection(title)} className="w-full flex items-center justify-between p-4 text-[13px] font-semibold hover:bg-muted/30 transition-colors">
                <span>{title}</span>
                <span className="text-muted-foreground text-[11px]">{expandedSections[title] ? "▼" : "▶"}</span>
              </button>
            </div>
          ))}

          <div className="flex gap-2 mt-3">
            <button onClick={handleScan} disabled={scanning} className={`flex-1 py-2.5 rounded-xl text-[12px] font-semibold transition-all ${scanning ? "bg-muted text-muted-foreground" : "bg-primary text-primary-foreground hover:brightness-105"}`}>
              {scanning ? "Scanning..." : "Initialize"}
            </button>
            <button className="flex-1 py-2.5 rounded-xl text-[12px] font-semibold border border-border hover:border-foreground/30 transition-all">
              Deinitialize
            </button>
          </div>
        </div>

        {/* Center: Camera */}
        <div className="shen-card overflow-hidden" style={{ background: "hsl(var(--sidebar-background))" }}>
          <div className="aspect-[3/4] flex items-center justify-center relative">
            {scanning ? (
              <div className="text-center">
                <div className="w-24 h-24 rounded-full border-2 border-dashed border-primary animate-spin mx-auto mb-4" />
                <p className="text-[14px] font-medium" style={{ color: "hsl(var(--sidebar-foreground))" }}>Scanning... hold still</p>
                <p className="text-[12px] font-mono mt-1" style={{ color: "hsl(var(--sidebar-muted))" }}>28s remaining</p>
              </div>
            ) : hasResult ? (
              <div className="text-center">
                <div className="w-20 h-20 rounded-full bg-primary/20 border-2 border-primary flex items-center justify-center mx-auto mb-3">
                  <span className="text-primary text-2xl font-bold">✓</span>
                </div>
                <p className="text-[14px] font-semibold" style={{ color: "hsl(var(--sidebar-foreground))" }}>Scan complete</p>
                <p className="text-[12px] font-mono mt-1" style={{ color: "hsl(var(--sidebar-muted))" }}>28s · all vitals</p>
              </div>
            ) : (
              <div className="text-center">
                <div className="w-48 h-64 border-2 border-dashed border-primary/40 rounded-2xl mx-auto mb-4 flex items-center justify-center">
                  <div className="text-center">
                    <div className="text-4xl mb-2">📷</div>
                    <p className="text-[12px] font-medium" style={{ color: "hsl(var(--sidebar-muted))" }}>Camera preview</p>
                  </div>
                </div>
                <button onClick={handleScan} className="px-8 py-3 rounded-xl text-[14px] font-bold bg-primary/20 text-primary border border-primary/30 hover:bg-primary/30 transition-all">
                  START
                </button>
              </div>
            )}
          </div>
          <div className="p-3 flex items-center justify-center gap-4 border-t" style={{ borderColor: "hsl(var(--sidebar-border))" }}>
            <div className="text-center flex-1 p-3 rounded-lg" style={{ background: "hsl(var(--sidebar-accent))" }}>
              <div className="text-[10px] uppercase tracking-wider mb-1" style={{ color: "hsl(var(--sidebar-muted))" }}>Heart rate</div>
              <div className="text-lg font-bold font-mono" style={{ color: "hsl(var(--sidebar-foreground))" }}>{hasResult ? "72" : "—"}</div>
            </div>
            <div className="text-center flex-1 p-3 rounded-lg" style={{ background: "hsl(var(--sidebar-accent))" }}>
              <div className="text-[10px] uppercase tracking-wider mb-1" style={{ color: "hsl(var(--sidebar-muted))" }}>Blood pressure</div>
              <div className="text-lg font-bold font-mono" style={{ color: "hsl(var(--sidebar-foreground))" }}>{hasResult ? "118/76" : "—"}</div>
            </div>
          </div>
        </div>

        {/* Right panel */}
        <div className="space-y-3">
          <div className="shen-card p-4">
            <div className="text-[11px] font-bold uppercase tracking-[1.2px] text-muted-foreground mb-3">Measurement details</div>
            {[
              { label: "Face state", value: hasResult ? "OK" : "TOO_FAR" },
              { label: "Measurement state", value: hasResult ? "COMPLETED" : "NOT_STARTED" },
              { label: "Measurement progress", value: hasResult ? "100%" : "—" },
              { label: "Signal quality", value: hasResult ? "Good" : "—" },
            ].map((d) => (
              <div key={d.label} className="flex justify-between py-1.5 text-[12px]">
                <span className="text-muted-foreground">{d.label}</span>
                <span className="font-mono font-semibold">{d.value}</span>
              </div>
            ))}
          </div>
          <div className="shen-card p-4">
            <div className="text-[11px] font-bold uppercase tracking-[1.2px] text-muted-foreground mb-3">Measurement results</div>
            <div className="space-y-1">
              {results.map((r) => (
                <div key={r.label} className="flex justify-between py-1 text-[11px]">
                  <span className="text-muted-foreground">{r.label}</span>
                  <span className="font-mono font-semibold">{r.value} {r.unit && <span className="text-muted-foreground font-normal">{r.unit}</span>}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

const integrations = [
  { title: "Mobile SDK", desc: "Native SDK for iOS and Android. Full camera access, best performance, offline capable.", setup: "~2h", platforms: "iOS, Android, Flutter, RN", tag: "popular" },
  { title: "Web SDK", desc: "JavaScript SDK for browser-based scanning. Works with any web framework. WebRTC camera.", setup: "~1h", platforms: "JS, React, Vue, Angular" },
  { title: "REST API", desc: "Direct HTTP API. Send video frames, get vitals back. Full control, any language.", setup: "~30min", platforms: "any language" },
  { title: "MCP server", desc: "Connect Shen AI to Claude, ChatGPT, or any LLM. Let AI agents request vitals data.", setup: "~15min", platforms: "any MCP client", tag: "new" },
  { title: "Agent-to-agent", desc: "Your AI agents call our AI agents. Autonomous health data workflows. A2A protocol.", setup: "~1h", platforms: "A2A protocol", tag: "new" },
  { title: "Personalized scan link", desc: "Zero integration. Send a personalized link. User scans in browser, results via webhook.", setup: "~5min", platforms: "no dev needed", tag: "no code" },
];

const helpItems = [
  { condition: "Building a mobile app", method: "Mobile SDK" },
  { condition: "Building a web platform", method: "Web SDK" },
  { condition: "Adding AI health features", method: "MCP server" },
  { condition: "No developer team", method: "Personalized scan link" },
  { condition: "Full backend control", method: "REST API" },
  { condition: "Autonomous workflows", method: "Agent-to-agent" },
];

const tagStyles: Record<string, string> = {
  popular: "bg-primary text-primary-foreground",
  new: "bg-foreground text-background",
  "no code": "bg-warning/15 text-warning",
};

export default function Integrations() {
  return (
    <div>
      <h2 className="text-xl font-bold tracking-[-0.5px] mb-2">Integrate Shen AI</h2>
      <p className="text-muted-foreground text-[14px] mb-8 leading-relaxed">
        Different products need different approaches. Pick what fits.
      </p>

      <div className="grid grid-cols-3 gap-4 mb-7">
        {integrations.map((int) => (
          <div key={int.title} className="shen-card p-6 cursor-pointer hover:border-primary/50 hover:shadow-md transition-all duration-200 relative group">
            {int.tag && <span className={`shen-tag absolute top-4 right-4 ${tagStyles[int.tag] || ""}`}>{int.tag}</span>}
            <h3 className="text-[15px] font-bold mb-2 tracking-[-0.2px]">{int.title}</h3>
            <p className="text-[12px] text-muted-foreground leading-relaxed mb-5">{int.desc}</p>
            <div className="flex gap-4 text-[11px] text-muted-foreground border-t border-border/50 pt-3 font-mono">
              <span>setup: <strong className="text-foreground">{int.setup}</strong></span>
              <span>{int.platforms}</span>
            </div>
          </div>
        ))}
      </div>

      <div className="shen-card p-6">
        <div className="font-bold text-[15px] mb-5 tracking-[-0.2px]">Not sure which to pick?</div>
        <div className="grid grid-cols-2 gap-5">
          {helpItems.map((h) => (
            <div key={h.condition}>
              <strong className="block text-[14px] mb-1 font-medium">{h.condition}</strong>
              <span className="text-muted-foreground text-[13px]">→ {h.method}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

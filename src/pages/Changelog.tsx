import { useState } from "react";

const releases = [
  {
    version: "3.2.0", date: "Feb 24, 2026", tag: "latest",
    summary: "Improved face detection accuracy and added stress index vital.",
    changes: ["Added stress index as a new measurable vital", "Improved face detection in low-light conditions by 40%", "Reduced SDK initialization time by 25%", "Fixed intermittent crash on Android 14 devices", "Updated internal ML models for blood pressure estimation"],
    downloads: [
      { label: "Android SDK (.aar)", file: "shen-ai-sdk-3.2.0.aar" },
      { label: "iOS SDK (.xcframework)", file: "shen-ai-sdk-3.2.0.xcframework.zip" },
      { label: "Web SDK (npm)", file: null, npm: "@shen-ai/web-sdk@3.2.0" },
    ],
  },
  {
    version: "3.1.2", date: "Jan 15, 2026", tag: "stable",
    summary: "Bug fixes and performance improvements for scan accuracy.",
    changes: ["Fixed SpO2 readings inconsistency on certain Samsung devices", "Improved HRV calculation algorithm", "Added support for landscape orientation during scans", "Reduced memory usage by 15% during active scanning"],
    downloads: [
      { label: "Android SDK (.aar)", file: "shen-ai-sdk-3.1.2.aar" },
      { label: "iOS SDK (.xcframework)", file: "shen-ai-sdk-3.1.2.xcframework.zip" },
      { label: "Web SDK (npm)", file: null, npm: "@shen-ai/web-sdk@3.1.2" },
    ],
  },
  {
    version: "3.1.0", date: "Dec 3, 2025", tag: "",
    summary: "New group analytics API and multi-user session support.",
    changes: ["Introduced Group Analytics API for aggregated team data", "Added multi-user session management", "New callback for real-time vitals streaming", "Improved blood pressure estimation model (v4)", "Added TypeScript type definitions for Web SDK", "Deprecated legacy scan callback (will be removed in v4.0)"],
    downloads: [
      { label: "Android SDK (.aar)", file: "shen-ai-sdk-3.1.0.aar" },
      { label: "iOS SDK (.xcframework)", file: "shen-ai-sdk-3.1.0.xcframework.zip" },
      { label: "Web SDK (npm)", file: null, npm: "@shen-ai/web-sdk@3.1.0" },
    ],
  },
  {
    version: "3.0.0", date: "Oct 18, 2025", tag: "",
    summary: "Major release with new scanning engine and breaking API changes.",
    changes: ["Complete rewrite of the scanning engine for 2x faster results", "Breaking: New initialization API — see migration guide", "Added respiratory rate vital", "New permission handling for camera access", "Minimum iOS version raised to 15.0", "Minimum Android API level raised to 26"],
    downloads: [
      { label: "Android SDK (.aar)", file: "shen-ai-sdk-3.0.0.aar" },
      { label: "iOS SDK (.xcframework)", file: "shen-ai-sdk-3.0.0.xcframework.zip" },
      { label: "Web SDK (npm)", file: null, npm: "@shen-ai/web-sdk@3.0.0" },
    ],
  },
];

export default function Changelog() {
  const [expandedVersion, setExpandedVersion] = useState<string>("3.2.0");

  return (
    <div>
      <div className="flex items-center justify-between mb-8">
        <div>
          <h2 className="text-xl font-bold tracking-[-0.5px] mb-2">What's new</h2>
          <p className="text-muted-foreground text-[14px] leading-relaxed">SDK releases, updates, and downloadable kits.</p>
        </div>
        <a href="https://developer.shen.ai/" target="_blank" rel="noopener noreferrer" className="shen-btn-outline text-[13px]">Full docs ↗</a>
      </div>

      <div className="space-y-4">
        {releases.map((release) => {
          const isExpanded = expandedVersion === release.version;
          return (
            <div key={release.version} className="shen-card overflow-hidden">
              <button onClick={() => setExpandedVersion(isExpanded ? "" : release.version)} className="w-full text-left p-5 flex items-center gap-4 hover:bg-muted/30 transition-colors">
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-3 mb-1">
                    <span className="font-bold text-[15px] font-mono">v{release.version}</span>
                    {release.tag === "latest" && <span className="shen-tag bg-primary/15 text-primary-foreground border-primary/30">latest</span>}
                    {release.tag === "stable" && <span className="shen-tag">stable</span>}
                    <span className="text-muted-foreground text-[12px]">{release.date}</span>
                  </div>
                  <p className="text-muted-foreground text-[13px]">{release.summary}</p>
                </div>
                <span className="text-muted-foreground text-[12px] shrink-0">{isExpanded ? "▲" : "▼"}</span>
              </button>
              {isExpanded && (
                <div className="border-t border-border">
                  <div className="p-5 grid grid-cols-[1fr_auto] gap-8">
                    <div>
                      <div className="text-[11px] uppercase tracking-[1.5px] text-muted-foreground font-medium mb-3">Changes</div>
                      <ul className="space-y-2">
                        {release.changes.map((change, i) => (
                          <li key={i} className="flex items-start gap-2 text-[13px] leading-relaxed">
                            <span className="mt-1 shrink-0" style={{ color: "#2f981e" }}>•</span>
                            <span>{change}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                    <div className="w-[220px]">
                      <div className="text-[11px] uppercase tracking-[1.5px] text-muted-foreground font-medium mb-3">Download SDK</div>
                      <div className="space-y-2">
                        {release.downloads.map((dl) => (
                          <div key={dl.label} className="p-3 rounded-lg border border-border hover:border-primary/40 hover:bg-primary/5 transition-all cursor-pointer group">
                            <div className="text-[13px] font-medium group-hover:text-primary transition-colors">{dl.label}</div>
                            <div className="text-[11px] text-muted-foreground font-mono mt-0.5">
                              {dl.npm ? <span>npm i {dl.npm}</span> : <span>↓ {dl.file}</span>}
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}

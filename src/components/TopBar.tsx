import { useState, useRef, useEffect } from "react";
import { useLocation, useNavigate } from "react-router-dom";

const pageTitles: Record<string, string> = {
  "/": "Dashboard",
  "/getting-started": "Getting started",
  "/integrations": "Integrate Shen AI",
  "/marketplace": "Marketplace",
  "/playground": "Playground",
  "/analytics": "Analytics",
  "/custom-events": "Custom events",
  "/sdk-keys": "SDK keys",
  "/team": "Team",
  "/settings": "Settings",
  "/billing": "Billing",
  "/referral": "Refer & earn",
  "/changelog": "What's new",
  "/support": "Support",
};

export default function TopBar({ onToggleChat }: { onToggleChat?: () => void }) {
  const location = useLocation();
  const navigate = useNavigate();
  const title = pageTitles[location.pathname] || "Dashboard";
  const [showAvatarMenu, setShowAvatarMenu] = useState(false);
  const [showFeedback, setShowFeedback] = useState(false);
  const [feedbackText, setFeedbackText] = useState("");
  const [feedbackSent, setFeedbackSent] = useState(false);
  const menuRef = useRef<HTMLDivElement>(null);
  const feedbackRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handler = (e: MouseEvent) => {
      if (menuRef.current && !menuRef.current.contains(e.target as Node)) setShowAvatarMenu(false);
      if (feedbackRef.current && !feedbackRef.current.contains(e.target as Node)) setShowFeedback(false);
    };
    document.addEventListener("mousedown", handler);
    return () => document.removeEventListener("mousedown", handler);
  }, []);

  const submitFeedback = () => {
    if (!feedbackText.trim()) return;
    setFeedbackSent(true);
    setFeedbackText("");
    setTimeout(() => { setFeedbackSent(false); setShowFeedback(false); }, 1500);
  };

  return (
    <header className="flex items-center justify-between px-8 h-14 border-b border-border bg-card sticky top-0 z-40">
      <span className="font-semibold text-[15px] tracking-[-0.3px]">{title}</span>
      <div className="flex items-center gap-3">
        <button onClick={onToggleChat} className="flex items-center gap-1.5 text-[12px] font-medium text-muted-foreground hover:text-foreground transition-colors px-2.5 py-1.5 rounded-lg hover:bg-muted/50">
          <span>💬</span> Ask
        </button>
        <a href="https://developer.shen.ai/" target="_blank" rel="noopener noreferrer" className="text-[12px] font-medium text-muted-foreground hover:text-foreground transition-colors px-2.5 py-1.5 rounded-lg hover:bg-muted/50">
          Developers
        </a>

        {/* Feedback */}
        <div className="relative" ref={feedbackRef}>
          <button onClick={() => setShowFeedback(!showFeedback)} className="text-[12px] font-medium text-muted-foreground hover:text-foreground transition-colors px-2.5 py-1.5 rounded-lg hover:bg-muted/50">
            Feedback
          </button>
          {showFeedback && (
            <div className="absolute right-0 top-10 w-[300px] bg-card border border-border rounded-xl shadow-xl p-4 z-50">
              {feedbackSent ? (
                <div className="text-center py-4">
                  <div className="text-2xl mb-2">✓</div>
                  <p className="text-[13px] font-semibold">Thanks for your feedback!</p>
                </div>
              ) : (
                <>
                  <div className="text-[13px] font-semibold mb-3">Send feedback</div>
                  <textarea rows={4} value={feedbackText} onChange={(e) => setFeedbackText(e.target.value)} placeholder="Tell us what you think..." className="shen-input text-[13px] resize-none mb-3" />
                  <div className="flex gap-2">
                    <button onClick={submitFeedback} className="shen-btn-primary text-[12px] flex-1">Send</button>
                    <button onClick={() => setShowFeedback(false)} className="shen-btn-outline text-[12px]">Cancel</button>
                  </div>
                </>
              )}
            </div>
          )}
        </div>

        <button onClick={() => navigate("/changelog")} className="text-[12px] font-medium text-muted-foreground hover:text-foreground transition-colors px-2.5 py-1.5 rounded-lg hover:bg-muted/50">
          What's new
        </button>

        {/* Avatar */}
        <div className="relative" ref={menuRef}>
          <button onClick={() => setShowAvatarMenu(!showAvatarMenu)} className="w-8 h-8 rounded-full bg-foreground text-background flex items-center justify-center text-[11px] font-bold cursor-pointer hover:opacity-80 transition-opacity">
            SK
          </button>
          {showAvatarMenu && (
            <div className="absolute right-0 top-10 w-[260px] bg-card border border-border rounded-xl shadow-xl overflow-hidden z-50">
              <div className="p-4 border-b border-border">
                <div className="flex items-center justify-between mb-2">
                  <span className="text-[13px] font-semibold">Balance</span>
                  <a href="/billing" className="text-[11px] font-semibold hover:underline" style={{ color: "#2f981e" }}>Upgrade</a>
                </div>
                <div className="flex justify-between text-[12px]">
                  <span className="text-muted-foreground">Total</span>
                  <span className="font-semibold">500 scans</span>
                </div>
                <div className="flex justify-between text-[12px]">
                  <span className="text-muted-foreground">Remaining</span>
                  <span className="font-semibold">188</span>
                </div>
              </div>
              <div className="px-4 py-3 border-b border-border">
                <div className="text-[10px] uppercase tracking-wider text-muted-foreground mb-1">Current workspace</div>
                <div className="flex items-center justify-between">
                  <div>
                    <div className="text-[13px] font-semibold">My workspace</div>
                    <div className="text-[11px] text-muted-foreground">Core plan</div>
                  </div>
                  <button className="text-muted-foreground hover:text-foreground text-[14px]">⇄</button>
                </div>
              </div>
              <div className="py-1">
                {[{ label: "Settings", to: "/settings" }, { label: "Billing", to: "/billing" }, { label: "Team", to: "/team" }].map((item) => (
                  <button key={item.label} onClick={() => { navigate(item.to); setShowAvatarMenu(false); }} className="w-full text-left px-4 py-2.5 text-[13px] hover:bg-muted/50 transition-colors">
                    {item.label}
                  </button>
                ))}
              </div>
              <div className="border-t border-border py-1">
                {[{ label: "Usage analytics", to: "/analytics" }, { label: "What's new", to: "/changelog" }].map((item) => (
                  <button key={item.label} onClick={() => { navigate(item.to); setShowAvatarMenu(false); }} className="w-full text-left px-4 py-2.5 text-[13px] hover:bg-muted/50 transition-colors">
                    {item.label}
                  </button>
                ))}
              </div>
              <div className="border-t border-border py-1">
                <a href="https://developer.shen.ai/" target="_blank" rel="noopener noreferrer" className="w-full flex items-center justify-between px-4 py-2.5 text-[13px] hover:bg-muted/50 transition-colors">
                  <span>Developers</span><span className="text-muted-foreground text-[11px]">↗</span>
                </a>
              </div>
              <div className="border-t border-border py-1">
                <button className="w-full text-left px-4 py-2.5 text-[13px] text-muted-foreground hover:bg-muted/50 hover:text-foreground transition-colors flex items-center gap-2">
                  <span>↪</span> Sign out
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </header>
  );
}

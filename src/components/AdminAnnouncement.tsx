import { useState, useEffect } from "react";

const DEMO_ANNOUNCEMENT = {
  id: "webinar-march-2026",
  title: "Join our upcoming webinar",
  message: "Learn about the latest SDK features and best practices for health integration. March 28, 2026 at 15:00 CET.",
  ctaLabel: "Register now",
  ctaUrl: "#",
};

export default function AdminAnnouncement() {
  const [show, setShow] = useState(false);

  useEffect(() => {
    const stored = localStorage.getItem("dismissed-announcements");
    const d = stored ? JSON.parse(stored) : [];
    if (!d.includes(DEMO_ANNOUNCEMENT.id)) {
      setTimeout(() => setShow(true), 1500);
    }
  }, []);

  const dismiss = () => {
    const stored = localStorage.getItem("dismissed-announcements");
    const d = stored ? JSON.parse(stored) : [];
    d.push(DEMO_ANNOUNCEMENT.id);
    localStorage.setItem("dismissed-announcements", JSON.stringify(d));
    setShow(false);
  };

  if (!show) return null;

  return (
    <div className="fixed top-0 left-[240px] right-0 z-[100] bg-[#2f981e] text-white px-6 py-2.5 flex items-center justify-between animate-in slide-in-from-top duration-300">
      <div className="flex items-center gap-3">
        <span className="text-[11px] font-bold uppercase tracking-wider bg-white/20 px-2 py-0.5 rounded">Webinar</span>
        <span className="text-[13px] font-medium">{DEMO_ANNOUNCEMENT.title} — {DEMO_ANNOUNCEMENT.message}</span>
      </div>
      <div className="flex items-center gap-3">
        <a href={DEMO_ANNOUNCEMENT.ctaUrl} className="text-[12px] font-bold underline hover:no-underline">{DEMO_ANNOUNCEMENT.ctaLabel}</a>
        <button onClick={dismiss} className="text-white/70 hover:text-white text-[14px] transition-colors">✕</button>
      </div>
    </div>
  );
}

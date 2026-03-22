import { useState, useEffect } from "react";
import { Outlet } from "react-router-dom";
import ShenSidebar from "./ShenSidebar";
import TopBar from "./TopBar";
import AdminAnnouncement from "./AdminAnnouncement";
import ChatPanel from "./ChatPanel";

export default function DashboardLayout() {
  const [chatOpen, setChatOpen] = useState(false);

  useEffect(() => {
    const handler = () => setChatOpen((prev) => !prev);
    window.addEventListener("toggle-chat", handler);
    return () => window.removeEventListener("toggle-chat", handler);
  }, []);

  return (
    <div className="flex min-h-screen">
      <ShenSidebar />
      <div className={`flex-1 ml-[240px] transition-all duration-300 ${chatOpen ? "mr-[380px]" : ""}`}>
        <TopBar onToggleChat={() => setChatOpen(!chatOpen)} />
        <main className="p-8 max-w-[1100px]">
          <Outlet />
        </main>
      </div>
      <ChatPanel open={chatOpen} onClose={() => setChatOpen(false)} />
      <AdminAnnouncement />
    </div>
  );
}

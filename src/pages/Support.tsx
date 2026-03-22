import { useState } from "react";

const tickets = [
  { id: "T-001", subject: "SDK initialization failing on Android 14", status: "open", priority: "high", created: "Mar 20, 2026", lastUpdate: "2 hours ago" },
  { id: "T-002", subject: "Question about GDPR consent flow", status: "resolved", priority: "medium", created: "Mar 15, 2026", lastUpdate: "3 days ago" },
  { id: "T-003", subject: "Blood pressure accuracy concern", status: "in-progress", priority: "medium", created: "Mar 12, 2026", lastUpdate: "1 day ago" },
];

const statusStyles: Record<string, { label: string; cls: string }> = {
  open: { label: "Open", cls: "bg-warning/15 text-warning" },
  "in-progress": { label: "In progress", cls: "bg-primary/15 text-primary-foreground" },
  resolved: { label: "Resolved", cls: "bg-success/15 text-success" },
};

const priorityStyles: Record<string, string> = {
  high: "bg-destructive/15 text-destructive",
  medium: "bg-warning/15 text-warning",
  low: "bg-muted text-muted-foreground",
};

export default function Support() {
  const [showNew, setShowNew] = useState(false);

  const openChat = () => {
    // Dispatch a custom event to toggle the chat panel
    window.dispatchEvent(new CustomEvent('toggle-chat'));
  };

  return (
    <div>
      <div className="flex items-center justify-between mb-8">
        <div>
          <h2 className="text-xl font-bold tracking-[-0.5px] mb-2">Support</h2>
          <p className="text-muted-foreground text-[14px]">Submit a ticket or start a chat with our team</p>
        </div>
        <div className="flex gap-2">
          <button onClick={openChat} className="shen-btn-outline flex items-center gap-2">
            <span>💬</span> Start a chat
          </button>
          <button onClick={() => setShowNew(!showNew)} className="shen-btn-primary">+ New ticket</button>
        </div>
      </div>

      {showNew && (
        <div className="shen-card border-primary/30 p-6 mb-5">
          <div className="shen-card-header">New support ticket</div>
          <div className="space-y-4 mb-5">
            <div>
              <label className="text-[12px] font-semibold block mb-2">Subject</label>
              <input className="shen-input" placeholder="Brief description of your issue" />
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="text-[12px] font-semibold block mb-2">Category</label>
                <select className="shen-input">
                  <option>SDK integration</option><option>Billing</option><option>Account</option><option>Technical issue</option><option>Feature request</option><option>Other</option>
                </select>
              </div>
              <div>
                <label className="text-[12px] font-semibold block mb-2">Priority</label>
                <select className="shen-input">
                  <option>Low</option><option>Medium</option><option>High</option>
                </select>
              </div>
            </div>
            <div>
              <label className="text-[12px] font-semibold block mb-2">Description</label>
              <textarea rows={4} className="shen-input resize-none" placeholder="Describe your issue in detail..." />
            </div>
          </div>
          <div className="flex gap-2">
            <button className="shen-btn-primary">Submit ticket</button>
            <button onClick={() => setShowNew(false)} className="shen-btn-outline">Cancel</button>
          </div>
        </div>
      )}

      <div className="shen-card p-6">
        <div className="flex items-center justify-between mb-5">
          <span className="shen-card-header mb-0">Your tickets</span>
          <span className="text-[12px] text-muted-foreground">{tickets.length} tickets</span>
        </div>
        <table className="w-full">
          <thead>
            <tr>
              {["ID", "Subject", "Status", "Priority", "Created", "Last update"].map((h) => (
                <th key={h} className="shen-table-th">{h}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {tickets.map((t) => {
              const st = statusStyles[t.status];
              return (
                <tr key={t.id} className="group hover:bg-muted/30 transition-colors cursor-pointer">
                  <td className="shen-table-td font-mono text-[12px] text-muted-foreground">{t.id}</td>
                  <td className="shen-table-td text-[13px] font-medium">{t.subject}</td>
                  <td className="shen-table-td"><span className={`shen-tag ${st.cls}`}>{st.label}</span></td>
                  <td className="shen-table-td"><span className={`shen-tag ${priorityStyles[t.priority]}`}>{t.priority}</span></td>
                  <td className="shen-table-td text-[12px] text-muted-foreground">{t.created}</td>
                  <td className="shen-table-td text-[12px] text-muted-foreground">{t.lastUpdate}</td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
}

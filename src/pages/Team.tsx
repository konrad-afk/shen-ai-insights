import { useState } from "react";

const teamMembers = [
  { name: "Sarah Kim", email: "sarah@shen.ai", role: "Owner", initials: "SK", joined: "Jan 3, 2025", lastActive: "2 min ago" },
  { name: "Jan Mueller", email: "jan@company.com", role: "Admin", initials: "JM", joined: "Feb 12, 2025", lastActive: "1 hour ago" },
  { name: "Priya Patel", email: "priya@company.com", role: "Developer", initials: "PP", joined: "Feb 15, 2025", lastActive: "3 days ago" },
  { name: "Tom Chen", email: "tom@company.com", role: "Viewer", initials: "TC", joined: "Feb 20, 2025", lastActive: "Never" },
];

const pendingInvites = [
  { email: "alex@company.com", role: "Developer", sent: "Feb 22, 2025" },
  { email: "lisa@company.com", role: "Viewer", sent: "Feb 23, 2025" },
];

const roleStyles: Record<string, string> = {
  Owner: "bg-primary text-primary-foreground",
  Admin: "bg-warning/15 text-warning",
  Developer: "bg-foreground text-background",
  Viewer: "bg-muted text-muted-foreground",
};

export default function Team() {
  const [inviteEmail, setInviteEmail] = useState("");
  const [showRemoveTeam, setShowRemoveTeam] = useState(false);
  const [removeMember, setRemoveMember] = useState<string | null>(null);

  return (
    <div>
      <div className="flex items-center justify-between mb-8">
        <div>
          <h2 className="text-xl font-bold tracking-[-0.5px] mb-2">Your team</h2>
          <p className="text-muted-foreground text-[14px]">
            {teamMembers.length} members · {pendingInvites.length} pending invites
          </p>
        </div>
        <div className="flex items-center gap-2">
          <input type="email" placeholder="email@company.com" value={inviteEmail} onChange={(e) => setInviteEmail(e.target.value)} className="shen-input w-60" />
          <button className="shen-btn-primary">Invite</button>
        </div>
      </div>

      <div className="shen-card p-6 mb-5">
        <div className="flex items-center justify-between mb-5">
          <span className="shen-card-header mb-0">Active members</span>
          <span className="text-[12px] text-muted-foreground">{teamMembers.length}</span>
        </div>
        <table className="w-full">
          <thead>
            <tr>
              {["Member", "Role", "Joined", "Last active", ""].map((h) => (
                <th key={h} className="shen-table-th">{h}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {teamMembers.map((m) => (
              <tr key={m.email} className="group hover:bg-muted/30 transition-colors">
                <td className="shen-table-td">
                  <div className="flex items-center gap-3">
                    <div className="w-8 h-8 rounded-full bg-muted flex items-center justify-center text-[11px] font-bold shrink-0">{m.initials}</div>
                    <div>
                      <div className="font-medium text-[14px]">{m.name}</div>
                      <div className="text-muted-foreground text-[12px]">{m.email}</div>
                    </div>
                  </div>
                </td>
                <td className="shen-table-td"><span className={`shen-tag ${roleStyles[m.role]}`}>{m.role}</span></td>
                <td className="shen-table-td font-mono text-[12px] text-muted-foreground">{m.joined}</td>
                <td className="shen-table-td">
                  <div className="flex items-center gap-2">
                    <span className={`w-2 h-2 rounded-full ${m.lastActive === "Never" ? "bg-border" : m.lastActive.includes("min") ? "bg-success" : "bg-warning"}`} />
                    <span className="text-muted-foreground text-[13px]">{m.lastActive}</span>
                  </div>
                </td>
                <td className="shen-table-td">
                  {m.role !== "Owner" && (
                    removeMember === m.email ? (
                      <div className="flex items-center gap-2">
                        <button onClick={() => setRemoveMember(null)} className="text-[12px] text-destructive font-semibold hover:underline">Remove</button>
                        <button onClick={() => setRemoveMember(null)} className="text-[12px] text-muted-foreground hover:text-foreground">Cancel</button>
                      </div>
                    ) : (
                      <button onClick={() => setRemoveMember(m.email)} className="shen-btn-ghost opacity-0 group-hover:opacity-100 font-mono text-[12px]">Remove</button>
                    )
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <div className="shen-card p-6 mb-5">
        <div className="flex items-center justify-between mb-5">
          <span className="shen-card-header mb-0">Pending invites</span>
          <span className="text-[12px] text-muted-foreground">{pendingInvites.length}</span>
        </div>
        {pendingInvites.map((inv) => (
          <div key={inv.email} className="flex items-center justify-between py-3.5 border-b border-border/50 last:border-b-0">
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 rounded-full border-2 border-dashed border-border flex items-center justify-center text-[11px] text-muted-foreground">?</div>
              <div>
                <div className="text-[14px] font-medium">{inv.email}</div>
                <div className="text-muted-foreground text-[12px]">Sent {inv.sent} · {inv.role}</div>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <button className="text-[12px] font-semibold hover:underline" style={{ color: "#2f981e" }}>Resend</button>
              <button className="text-destructive text-[12px] font-semibold hover:underline">Revoke</button>
            </div>
          </div>
        ))}
      </div>

      <div className="shen-card p-6 mb-5">
        <div className="shen-card-header">Role permissions</div>
        <div className="grid grid-cols-4 gap-5">
          {[
            { role: "Owner", perms: "Full access, billing, delete workspace" },
            { role: "Admin", perms: "Manage team, keys, integrations" },
            { role: "Developer", perms: "SDK access, playground, analytics" },
            { role: "Viewer", perms: "Read-only analytics, no SDK access" },
          ].map((r) => (
            <div key={r.role}>
              <span className={`shen-tag inline-block mb-2.5 ${roleStyles[r.role]}`}>{r.role}</span>
              <p className="text-[12px] text-muted-foreground leading-relaxed">{r.perms}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Remove team */}
      <div className="shen-card p-6 border-destructive/20">
        <div className="flex items-center justify-between">
          <div>
            <div className="text-[14px] font-semibold mb-1">Remove team</div>
            <p className="text-[12px] text-muted-foreground">Permanently delete this team and revoke all member access. This action cannot be undone.</p>
          </div>
          <button onClick={() => setShowRemoveTeam(true)} className="shen-btn border border-destructive/30 text-destructive hover:bg-destructive/10 transition-colors text-[13px]">
            Remove team
          </button>
        </div>
      </div>

      {showRemoveTeam && (
        <div className="fixed inset-0 bg-foreground/50 z-50 flex items-center justify-center" onClick={() => setShowRemoveTeam(false)}>
          <div className="bg-card rounded-2xl p-8 max-w-md w-full border border-border shadow-xl" onClick={(e) => e.stopPropagation()}>
            <h3 className="text-lg font-bold mb-3">Remove team?</h3>
            <p className="text-[13px] text-muted-foreground mb-6 leading-relaxed">
              This will permanently delete the team and revoke access for all {teamMembers.length - 1} members. This action cannot be undone.
            </p>
            <div className="flex gap-3">
              <button className="shen-btn border border-destructive/30 text-destructive hover:bg-destructive/10 transition-colors">Remove team</button>
              <button onClick={() => setShowRemoveTeam(false)} className="shen-btn-outline">Cancel</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

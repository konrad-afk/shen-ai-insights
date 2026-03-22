import { useState } from "react";

const groups = [
  { id: "wellness-corp", name: "Wellness Corp", memberCount: 12 },
  { id: "youth-health", name: "Youth Health Tech", memberCount: 8 },
  { id: "cardio-labs", name: "CardioLabs", memberCount: 5 },
];

const members = [
  { name: "Sarah Kim", initials: "SK", email: "sarah@wellnesscorp.com", role: "Admin", status: "active", scans: 142, lastActive: "2 min ago", joinedDate: "Jan 2026" },
  { name: "James Chen", initials: "JC", email: "james@wellnesscorp.com", role: "Developer", status: "active", scans: 89, lastActive: "15 min ago", joinedDate: "Feb 2026" },
  { name: "Maria Lopez", initials: "ML", email: "maria@wellnesscorp.com", role: "Developer", status: "active", scans: 54, lastActive: "1 hour ago", joinedDate: "Feb 2026" },
  { name: "Tom Wright", initials: "TW", email: "tom@wellnesscorp.com", role: "Viewer", status: "inactive", scans: 12, lastActive: "1 week ago", joinedDate: "Mar 2026" },
  { name: "Aisha Patel", initials: "AP", email: "aisha@wellnesscorp.com", role: "Developer", status: "active", scans: 67, lastActive: "3 hours ago", joinedDate: "Jan 2026" },
];

const statusStyles: Record<string, { label: string; cls: string }> = {
  active: { label: "Active", cls: "bg-success/15 text-success" },
  inactive: { label: "Inactive", cls: "bg-muted text-muted-foreground" },
};

const roleStyles: Record<string, string> = {
  Admin: "bg-primary/15 text-primary-foreground",
  Developer: "bg-blue-light text-foreground",
  Viewer: "bg-muted text-muted-foreground",
};

export default function GroupAnalytics() {
  const [selectedGroup, setSelectedGroup] = useState(groups[0].id);
  const group = groups.find((g) => g.id === selectedGroup)!;

  const activeMembers = members.filter((m) => m.status === "active").length;
  const totalScans = members.reduce((a, m) => a + m.scans, 0);

  const stats = [
    { label: "members", value: String(members.length), sub: `in ${group.name}` },
    { label: "active now", value: String(activeMembers), sub: `of ${members.length} members` },
    { label: "total scans", value: totalScans.toLocaleString(), sub: "across group" },
    { label: "roles", value: String(new Set(members.map((m) => m.role)).size), sub: "distinct roles" },
  ];

  return (
    <div>
      <div className="flex items-center justify-between mb-8">
        <div>
          <h2 className="text-xl font-bold tracking-[-0.5px] mb-2">Group Analysis</h2>
          <p className="text-muted-foreground text-[14px]">
            View members, roles, and activity within your groups
          </p>
        </div>
        <select
          value={selectedGroup}
          onChange={(e) => setSelectedGroup(e.target.value)}
          className="shen-input w-auto text-[13px] pr-8"
        >
          {groups.map((g) => (
            <option key={g.id} value={g.id}>
              {g.name} ({g.memberCount})
            </option>
          ))}
        </select>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-4 gap-4 mb-7">
        {stats.map((s) => (
          <div key={s.label} className="shen-card p-5">
            <div className="shen-label mb-3">{s.label}</div>
            <div className="shen-metric">{s.value}</div>
            <div className="text-[12px] text-muted-foreground mt-1.5">{s.sub}</div>
          </div>
        ))}
      </div>

      {/* Role breakdown */}
      <div className="shen-card p-6 mb-5">
        <div className="shen-card-header">Role distribution</div>
        <div className="flex gap-3">
          {Object.entries(
            members.reduce<Record<string, number>>((acc, m) => {
              acc[m.role] = (acc[m.role] || 0) + 1;
              return acc;
            }, {})
          ).map(([role, count]) => (
            <div key={role} className="flex-1 border border-border rounded-xl p-4 text-center">
              <div className="text-xl font-bold mb-1">{count}</div>
              <div className="text-[12px] text-muted-foreground">{role}{count > 1 ? "s" : ""}</div>
            </div>
          ))}
        </div>
      </div>

      {/* Members Table */}
      <div className="shen-card p-6">
        <div className="flex items-center justify-between mb-5">
          <span className="shen-card-header mb-0">Group members</span>
          <span className="text-[12px] text-muted-foreground">{members.length} members</span>
        </div>
        <table className="w-full">
          <thead>
            <tr>
              {["Member", "Role", "Status", "Scans", "Last active", "Joined"].map((h) => (
                <th key={h} className="shen-table-th">{h}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {members.map((m) => {
              const st = statusStyles[m.status];
              return (
                <tr key={m.email} className="group hover:bg-muted/30 transition-colors">
                  <td className="shen-table-td">
                    <div className="flex items-center gap-2.5">
                      <div className="w-8 h-8 rounded-full bg-muted flex items-center justify-center text-[10px] font-bold shrink-0">
                        {m.initials}
                      </div>
                      <div>
                        <div className="font-medium text-[13px]">{m.name}</div>
                        <div className="text-muted-foreground text-[11px]">{m.email}</div>
                      </div>
                    </div>
                  </td>
                  <td className="shen-table-td">
                    <span className={`shen-tag ${roleStyles[m.role] || "bg-muted text-muted-foreground"}`}>{m.role}</span>
                  </td>
                  <td className="shen-table-td">
                    <span className={`shen-tag ${st.cls}`}>{st.label}</span>
                  </td>
                  <td className="shen-table-td font-mono text-[13px] font-semibold">{m.scans}</td>
                  <td className="shen-table-td text-[12px] text-muted-foreground">{m.lastActive}</td>
                  <td className="shen-table-td text-[12px] text-muted-foreground">{m.joinedDate}</td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
}

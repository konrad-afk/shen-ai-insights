export default function Settings() {
  return (
    <div>
      <h2 className="text-xl font-bold tracking-[-0.5px] mb-2">Settings</h2>
      <p className="text-muted-foreground text-[14px] mb-8 leading-relaxed">Manage your account, workspace, and notifications.</p>

      <div className="shen-card p-6 mb-5">
        <div className="shen-card-header">Profile</div>
        <div className="flex items-start gap-6">
          <div className="w-16 h-16 rounded-2xl bg-foreground text-background flex items-center justify-center text-lg font-bold shrink-0">SK</div>
          <div className="flex-1 space-y-4">
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="text-[12px] font-semibold block mb-2">Full name</label>
                <input className="shen-input" defaultValue="Sarah Kim" />
              </div>
              <div>
                <label className="text-[12px] font-semibold block mb-2">Email</label>
                <input className="shen-input" defaultValue="sarah@shen.ai" />
              </div>
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="text-[12px] font-semibold block mb-2">Company</label>
                <input className="shen-input" defaultValue="Shen AI Inc." />
              </div>
              <div>
                <label className="text-[12px] font-semibold block mb-2">Role</label>
                <select className="shen-input">
                  <option>Developer</option><option>CTO</option><option>Product Manager</option><option>Founder</option>
                </select>
              </div>
            </div>
          </div>
        </div>
        <div className="flex justify-end mt-6">
          <button className="shen-btn-primary">Save changes</button>
        </div>
      </div>

      <div className="shen-card p-6 mb-5">
        <div className="shen-card-header">Workspace</div>
        <div className="grid grid-cols-2 gap-4 mb-4">
          <div>
            <label className="text-[12px] font-semibold block mb-2">Workspace name</label>
            <input className="shen-input" defaultValue="Shen AI" />
          </div>
          <div>
            <label className="text-[12px] font-semibold block mb-2">Workspace ID</label>
            <div className="flex items-center gap-2">
              <input className="shen-input bg-muted font-mono" defaultValue="ws_shen_a8f2x4" readOnly />
              <button className="text-primary text-[12px] font-semibold shrink-0 hover:underline">Copy</button>
            </div>
          </div>
        </div>
        <div>
          <label className="text-[12px] font-semibold block mb-2">Default callback URL</label>
          <input className="shen-input font-mono" defaultValue="https://api.company.com/shen/callback" />
        </div>
      </div>

      <div className="shen-card p-6">
        <div className="shen-card-header">Notifications</div>
        {[
          { label: "Usage alerts", desc: "Get notified at 50%, 80%, and 100% of scan quota", on: true },
          { label: "Error alerts", desc: "Email when error rate exceeds 5% in 1 hour", on: true },
          { label: "Weekly summary", desc: "Scan stats and team activity every Monday", on: false },
          { label: "Product updates", desc: "New features, SDK releases, and changelogs", on: true },
        ].map((n) => (
          <div key={n.label} className="flex items-center justify-between py-3.5 border-b border-border/50 last:border-b-0">
            <div>
              <div className="text-[14px] font-medium">{n.label}</div>
              <div className="text-[12px] text-muted-foreground mt-0.5">{n.desc}</div>
            </div>
            <div className={`w-10 h-[22px] rounded-full cursor-pointer transition-colors duration-200 relative ${n.on ? "bg-primary" : "bg-border"}`}>
              <div className={`w-4 h-4 rounded-full bg-card absolute top-[3px] transition-all duration-200 shadow-sm ${n.on ? "right-[3px]" : "left-[3px]"}`} />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

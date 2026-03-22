import { useState } from "react";

const initialKeys = [
  { id: "1", name: "Android production", key: "sk-shen-prod-xxxx••••xxxx", env: "prod", platform: "mobile", created: "Jan 3, 2025", lastUsed: "2 min ago" },
  { id: "2", name: "iOS production", key: "sk-shen-prod-yyyy••••yyyy", env: "prod", platform: "mobile", created: "Jan 3, 2025", lastUsed: "5 min ago" },
  { id: "3", name: "Web integration", key: "sk-shen-prod-zzzz••••zzzz", env: "prod", platform: "web", created: "Feb 10, 2025", lastUsed: "14:12 today" },
  { id: "4", name: "Sandbox testing", key: "sk-shen-test-xxxx••••xxxx", env: "test", platform: "mobile", created: "Feb 18, 2025", lastUsed: "3 days ago" },
];

const envStyles: Record<string, string> = {
  prod: "bg-success/15 text-success",
  test: "bg-warning/15 text-warning",
  dev: "bg-foreground text-background",
};

const platformLabels: Record<string, string> = {
  mobile: "Mobile",
  web: "Web",
};

export default function ApiKeys() {
  const [showCreate, setShowCreate] = useState(false);
  const [keys, setKeys] = useState(initialKeys);
  const [revokeConfirm, setRevokeConfirm] = useState<string | null>(null);

  const handleRevoke = (id: string) => {
    setKeys((prev) => prev.filter((k) => k.id !== id));
    setRevokeConfirm(null);
  };

  return (
    <div>
      <div className="flex items-center justify-between mb-8">
        <div>
          <h2 className="text-xl font-bold tracking-[-0.5px] mb-2">SDK keys</h2>
          <p className="text-muted-foreground text-[14px]">Manage your SDK credentials.</p>
        </div>
        <button onClick={() => setShowCreate(!showCreate)} className="shen-btn-primary">+ Create key</button>
      </div>

      {showCreate && (
        <div className="shen-card border-primary/30 p-6 mb-5">
          <div className="shen-card-header">New SDK key</div>
          <div className="grid grid-cols-3 gap-4 mb-5">
            <div>
              <label className="text-[12px] font-semibold block mb-2">Name</label>
              <input className="shen-input" placeholder="e.g. Android production" />
            </div>
            <div>
              <label className="text-[12px] font-semibold block mb-2">Platform</label>
              <select className="shen-input">
                <option>Mobile</option><option>Web</option>
              </select>
            </div>
            <div>
              <label className="text-[12px] font-semibold block mb-2">Environment</label>
              <select className="shen-input">
                <option>Production</option><option>Test</option><option>Development</option>
              </select>
            </div>
          </div>
          <div className="flex gap-2">
            <button className="shen-btn-primary">Generate key</button>
            <button onClick={() => setShowCreate(false)} className="shen-btn-outline">Cancel</button>
          </div>
        </div>
      )}

      <div className="shen-card p-6">
        <div className="flex items-center justify-between mb-5">
          <span className="shen-card-header mb-0">SDK keys</span>
          <span className="text-[12px] text-muted-foreground">{keys.length} active</span>
        </div>
        {keys.map((k) => (
          <div key={k.id} className="flex items-center gap-4 py-4 border-b border-border/50 last:border-b-0">
            <div className="flex-1">
              <div className="flex items-center gap-2 mb-1">
                <span className="font-medium text-[14px]">{k.name}</span>
                <span className={`shen-tag ${envStyles[k.env]}`}>{k.env}</span>
                <span className="shen-tag bg-muted text-muted-foreground">{platformLabels[k.platform]}</span>
              </div>
              <div className="text-[12px] text-muted-foreground">Created {k.created} · Last used {k.lastUsed}</div>
            </div>
            <div className="shen-key-box gap-3">
              <span className="shen-key-text">{k.key}</span>
              <button className="shen-key-copy">copy</button>
            </div>
            {revokeConfirm === k.id ? (
              <div className="flex items-center gap-2">
                <button onClick={() => handleRevoke(k.id)} className="text-[12px] font-semibold text-destructive hover:underline">Confirm</button>
                <button onClick={() => setRevokeConfirm(null)} className="text-[12px] text-muted-foreground hover:text-foreground">Cancel</button>
              </div>
            ) : (
              <button onClick={() => setRevokeConfirm(k.id)} className="shen-btn-ghost font-mono text-[12px] hover:text-destructive">Revoke</button>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}

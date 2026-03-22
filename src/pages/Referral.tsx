const referrals = [
  { person: "jan@healthapp.io", date: "Feb 18", status: "Active", earned: "+500" },
  { person: "maria@wellness.co", date: "Feb 20", status: "Active", earned: "+500" },
  { person: "tom@startup.dev", date: "Feb 22", status: "Pending", earned: "—" },
];

export default function Referral() {
  return (
    <div>
      <div className="rounded-2xl p-10 text-center mb-7 text-white" style={{ background: 'hsl(var(--sidebar-background))' }}>
        <h2 className="text-2xl font-bold tracking-[-0.5px] mb-3">Give 500 scans, get 500 scans</h2>
        <p className="text-[14px] mb-7 leading-relaxed max-w-md mx-auto" style={{ color: 'hsl(var(--sidebar-muted))' }}>
          Share Shen.Ai with your network. For every signup that makes a scan, you both earn 500 scans.
        </p>
        <div className="inline-flex items-center gap-3 px-4 py-3 rounded-xl font-mono text-[13px] border" style={{ background: 'hsl(var(--sidebar-accent))', borderColor: 'hsl(var(--sidebar-border))' }}>
          <span style={{ color: 'hsl(var(--sidebar-foreground))' }}>https://shen.ai/ref/sk-a8f2</span>
          <button className="shen-key-copy">copy</button>
        </div>
        <div className="flex gap-2 justify-center mt-5">
          {["LinkedIn", "Twitter", "Email"].map((s) => (
            <button key={s} className="px-5 py-2.5 rounded-xl text-[13px] font-semibold transition-all duration-200 border" style={{ background: 'hsl(var(--sidebar-accent))', borderColor: 'hsl(var(--sidebar-border))', color: 'white' }}>
              {s}
            </button>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-3 gap-4 mb-7">
        {[
          { value: "3", label: "Signed up" },
          { value: "2", label: "Active" },
          { value: "1,000", label: "Scans earned" },
        ].map((s) => (
          <div key={s.label} className="shen-card p-6 text-center">
            <div className="shen-metric">{s.value}</div>
            <div className="text-[12px] text-muted-foreground mt-1.5">{s.label}</div>
          </div>
        ))}
      </div>

      <div className="shen-card p-6">
        <div className="shen-card-header">Your referrals</div>
        <table className="w-full">
          <thead>
            <tr>
              {["Person", "Signed up", "Status", "Earned"].map((h) => (
                <th key={h} className="shen-table-th">{h}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {referrals.map((r) => (
              <tr key={r.person} className="hover:bg-muted/30 transition-colors">
                <td className="shen-table-td">{r.person}</td>
                <td className="shen-table-td font-mono text-[13px] text-muted-foreground">{r.date}</td>
                <td className={`shen-table-td font-semibold ${r.status === "Active" ? "text-success" : "text-muted-foreground"}`}>{r.status}</td>
                <td className="shen-table-td font-semibold">{r.earned}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

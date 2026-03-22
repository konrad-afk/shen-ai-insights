import { useState } from "react";

const PLANS = [
  { id: "core", name: "Core", price: 900, markers: 8, description: "Essential vital signs", features: ["8 health markers", "User onboarding", "Localization", "Health report (PDF)", "Assisted implementation"] },
  { id: "professional", name: "Professional", price: 1680, markers: 25, description: "Full health insights", features: ["25 health markers", "White-label", "Studio insights", "UI/UX workshop", "Engineering support", "Priority support"] },
  { id: "enterprise", name: "Enterprise", price: 0, markers: 0, description: "Custom solution", features: ["Custom SLA", "Dedicated solution architect", "FHIR integration", "UI/UX customization", "On-premise option", "SSO/SAML"] },
];

const EXTRA_SCAN_RATE = 0.10;
const BASE_SCANS = 500;

const TOP_UP_PACKS = [
  { scans: 500, price: 45, perScan: "€0.09" },
  { scans: 1000, price: 80, perScan: "€0.08" },
  { scans: 5000, price: 350, perScan: "€0.07" },
  { scans: 10000, price: 600, perScan: "€0.06" },
];

const invoices = [
  { date: "Feb 1, 2025", amount: "€900.00", plan: "Core", status: "Paid" },
  { date: "Jan 1, 2025", amount: "€900.00", plan: "Core", status: "Paid" },
];

export default function Billing() {
  const [currentPlan, setCurrentPlan] = useState("core");
  const [monthlyScans, setMonthlyScans] = useState(500);
  const [topUpConfirm, setTopUpConfirm] = useState<number | null>(null);
  const [billingCycle, setBillingCycle] = useState<"monthly" | "yearly">("monthly");
  const [isTrial, setIsTrial] = useState(true);
  const [showEndTrialModal, setShowEndTrialModal] = useState(false);
  const [showStartPlanModal, setShowStartPlanModal] = useState(false);
  const [showEditCard, setShowEditCard] = useState(false);
  const [showYearlyModal, setShowYearlyModal] = useState(false);

  const plan = PLANS.find((p) => p.id === currentPlan)!;
  const yearlyDiscount = billingCycle === "yearly" ? 0.9 : 1;
  const extraScans = Math.max(0, monthlyScans - BASE_SCANS);
  const extraScansCost = extraScans * EXTRA_SCAN_RATE;
  const totalMonthly = (plan.price + extraScansCost) * yearlyDiscount;
  const displayTotal = billingCycle === "yearly" ? totalMonthly * 12 : totalMonthly;

  const scansUsed = 312;
  const scansRemaining = monthlyScans - scansUsed;
  const trialDaysLeft = 24;

  const handleCycleChange = (cycle: "monthly" | "yearly") => {
    if (cycle === "yearly" && billingCycle === "monthly" && !isTrial) {
      setShowYearlyModal(true);
    } else {
      setBillingCycle(cycle);
    }
  };

  const confirmYearly = () => {
    setBillingCycle("yearly");
    setShowYearlyModal(false);
  };

  return (
    <div>
      <h2 className="text-xl font-bold tracking-[-0.5px] mb-2">Billing</h2>
      <p className="text-muted-foreground text-[14px] mb-8 leading-relaxed">Manage your plan, scans, and invoices.</p>

      {/* Trial banner */}
      {isTrial && (
        <div className="bg-primary/10 border border-primary/20 rounded-xl p-5 mb-7 flex items-center justify-between">
          <div>
            <div className="flex items-center gap-3 mb-1">
              <span className="shen-tag bg-primary text-primary-foreground">30-day free trial</span>
              <span className="text-[13px] font-semibold">Your trial ends in {trialDaysLeft} days</span>
            </div>
            <p className="text-[12px] text-muted-foreground">Your card will be charged after the trial ends unless you cancel.</p>
          </div>
          <div className="flex gap-2">
            <button onClick={() => setShowStartPlanModal(true)} className="shen-btn-primary text-[12px]">Upgrade to paid plan</button>
            <button onClick={() => setShowEndTrialModal(true)} className="shen-btn-outline text-[12px]">End trial</button>
          </div>
        </div>
      )}

      {/* Current usage */}
      <div className="shen-card p-6 mb-7">
        <div className="shen-card-header">Current usage</div>
        <div className="grid grid-cols-4 gap-6">
          <div>
            <div className="shen-label mb-2">Plan</div>
            <div className="text-xl font-bold">{isTrial ? "Trial" : plan.name}</div>
          </div>
          <div>
            <div className="shen-label mb-2">{billingCycle === "yearly" ? "Yearly cost" : "Monthly cost"}</div>
            <div className="text-xl font-bold">
              €{Math.round(displayTotal).toLocaleString()}
              <span className="text-sm text-muted-foreground font-normal">{billingCycle === "yearly" ? "/yr" : "/mo"}</span>
            </div>
            {billingCycle === "yearly" && <div className="text-[11px] font-semibold" style={{ color: "#2f981e" }}>10% yearly discount applied</div>}
          </div>
          <div>
            <div className="shen-label mb-2">Scans used</div>
            <div className="text-xl font-bold">{scansUsed} <span className="text-sm text-muted-foreground font-normal">/ {monthlyScans.toLocaleString()}</span></div>
            <div className="h-1.5 bg-muted rounded-full mt-3 overflow-hidden">
              <div className="h-full bg-primary rounded-full transition-all" style={{ width: `${(scansUsed / monthlyScans) * 100}%` }} />
            </div>
            <div className="text-[12px] text-muted-foreground mt-1.5">{scansRemaining.toLocaleString()} remaining</div>
          </div>
          <div>
            <div className="shen-label mb-2">Billing period</div>
            <div className="text-[15px] font-semibold">{billingCycle === "yearly" ? "Mar 1, 2026 – Feb 28, 2027" : "Mar 1 – Mar 31, 2026"}</div>
            <div className="text-[12px] text-muted-foreground mt-1">{billingCycle === "yearly" ? "Renews in 12 months" : "Renews in 30 days"}</div>
          </div>
        </div>
      </div>

      {/* Billing cycle toggle */}
      <div className="flex items-center gap-3 mb-5">
        <span className="shen-label">Billing cycle</span>
        <div className="flex gap-2">
          <button onClick={() => handleCycleChange("monthly")} className={`text-[12px] px-4 py-2 rounded-xl border transition-all font-medium ${billingCycle === "monthly" ? "bg-foreground text-background border-foreground" : "border-border text-muted-foreground hover:text-foreground"}`}>Monthly</button>
          <button onClick={() => handleCycleChange("yearly")} className={`text-[12px] px-4 py-2 rounded-xl border transition-all font-medium ${billingCycle === "yearly" ? "bg-foreground text-background border-foreground" : "border-border text-muted-foreground hover:text-foreground"}`}>
            Yearly <span className="font-semibold ml-1" style={{ color: billingCycle === "yearly" ? "inherit" : "#2f981e" }}>-10%</span>
          </button>
        </div>
      </div>

      {/* Plans */}
      <div className="grid grid-cols-3 gap-4 mb-7">
        {PLANS.map((p) => {
          const monthlyPrice = p.id !== "enterprise" ? Math.round(p.price * yearlyDiscount) : 0;
          return (
            <div key={p.id} className={`shen-card p-6 relative transition-all duration-200 ${currentPlan === p.id ? "border-primary border-2 shadow-md" : ""}`}>
              {p.id === "professional" && <span className="shen-tag bg-primary text-primary-foreground absolute top-4 right-4">popular</span>}
              {p.id === "enterprise" && <span className="shen-tag bg-foreground text-background absolute top-4 right-4">medical SDK</span>}
              <div className="text-[11px] font-bold uppercase tracking-[1.5px] mb-4">{p.name}</div>
              <div className="flex items-baseline gap-0.5 mb-1">
                <span className="text-3xl font-bold tracking-tight">{p.id === "enterprise" ? "Custom" : `€${monthlyPrice.toLocaleString()}`}</span>
                {p.id !== "enterprise" && <span className="text-muted-foreground text-sm">/mo</span>}
              </div>
              <div className="text-[12px] text-muted-foreground mb-1">{p.id === "enterprise" ? "Unlimited scans" : `${BASE_SCANS} scans included`}</div>
              {p.id !== "enterprise" && <div className="text-[12px] text-muted-foreground mb-6">{p.markers} health markers · +€{EXTRA_SCAN_RATE.toFixed(2)}/extra scan</div>}
              {p.id === "enterprise" && <div className="text-[12px] text-muted-foreground mb-2">Custom health markers & SLA</div>}
              {p.id === "enterprise" && <div className="text-[11px] font-semibold mb-4" style={{ color: "#2f981e" }}>Medical SDK only available with Enterprise</div>}
              <ul className="space-y-2.5 mb-7">
                {p.features.map((f) => (
                  <li key={f} className="text-[14px] flex items-center gap-2.5">
                    <span style={{ color: "#2f981e" }} className="text-[11px]">✓</span>{f}
                  </li>
                ))}
              </ul>
              <button className={`w-full py-2.5 rounded-xl text-[13px] font-semibold transition-all duration-200 ${
                currentPlan === p.id ? "border border-border text-muted-foreground cursor-default"
                : p.id === "professional" ? "text-primary-foreground hover:brightness-105" : "border border-border hover:border-foreground/30"
              }`} style={currentPlan !== p.id && p.id === "professional" ? { backgroundColor: "#2f981e" } : undefined}>
                {currentPlan === p.id ? "Current plan" : p.id === "enterprise" ? "Contact sales" : "Upgrade"}
              </button>
            </div>
          );
        })}
      </div>

      {/* Scan volume + top-up */}
      <div className="grid grid-cols-2 gap-4 mb-7">
        <div className="shen-card p-6">
          <div className="shen-card-header">Monthly scan allocation</div>
          <p className="text-[13px] text-muted-foreground mb-5">{BASE_SCANS} included in your plan, additional at €{EXTRA_SCAN_RATE.toFixed(2)}/scan.</p>
          <div className="mb-4">
            <input type="range" min={500} max={20000} step={500} value={monthlyScans} onChange={(e) => setMonthlyScans(Number(e.target.value))} className="w-full accent-primary cursor-pointer" />
            <div className="flex justify-between text-[11px] text-muted-foreground mt-1"><span>500</span><span>20,000</span></div>
          </div>
          <div className="flex items-center justify-between p-4 rounded-xl bg-muted/50 border border-border">
            <div>
              <div className="font-bold text-lg">{monthlyScans.toLocaleString()} <span className="text-sm font-normal text-muted-foreground">scans/mo</span></div>
              {extraScans > 0 && <div className="text-[12px] text-muted-foreground">{extraScans.toLocaleString()} extra × €{EXTRA_SCAN_RATE.toFixed(2)} = +€{(extraScansCost * yearlyDiscount).toFixed(0)}/mo</div>}
            </div>
            <div className="text-right">
              <div className="font-bold text-lg">€{Math.round(totalMonthly).toLocaleString()}<span className="text-sm font-normal text-muted-foreground">/mo</span></div>
            </div>
          </div>
          {monthlyScans !== 500 && <button className="shen-btn-primary mt-4 text-[13px]">Save allocation</button>}
        </div>

        <div className="shen-card p-6">
          <div className="shen-card-header">Top up scans</div>
          <p className="text-[13px] text-muted-foreground mb-5">Running low? Buy a one-time scan pack. Scans never expire and roll over.</p>
          <div className="space-y-2.5">
            {TOP_UP_PACKS.map((pack) => (
              <button key={pack.scans} onClick={() => setTopUpConfirm(topUpConfirm === pack.scans ? null : pack.scans)}
                className={`w-full flex items-center justify-between p-3.5 rounded-xl border transition-all text-left ${topUpConfirm === pack.scans ? "border-primary bg-primary/5" : "border-border hover:border-primary/40 hover:bg-muted/30"}`}>
                <div>
                  <div className="font-semibold text-[14px]">{pack.scans.toLocaleString()} scans</div>
                  <div className="text-[11px] text-muted-foreground">{pack.perScan}/scan</div>
                </div>
                <div className="font-bold text-[15px]">€{pack.price}</div>
              </button>
            ))}
          </div>
          {topUpConfirm && (
            <div className="mt-4 flex items-center gap-3">
              <button className="shen-btn-primary text-[13px]">Buy {topUpConfirm.toLocaleString()} scans</button>
              <button onClick={() => setTopUpConfirm(null)} className="text-[13px] text-muted-foreground hover:text-foreground transition-colors">Cancel</button>
            </div>
          )}
        </div>
      </div>

      {/* Payment method */}
      <div className="shen-card p-6 mb-7">
        <div className="shen-card-header">Payment method</div>
        {!showEditCard ? (
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              <div className="w-12 h-8 rounded bg-muted flex items-center justify-center text-[10px] font-bold border border-border">VISA</div>
              <div>
                <div className="text-[14px] font-medium">•••• •••• •••• 4242</div>
                <div className="text-[12px] text-muted-foreground">Expires 12/27</div>
              </div>
            </div>
            <button onClick={() => setShowEditCard(true)} className="shen-btn-outline text-[12px]">Edit card</button>
          </div>
        ) : (
          <div className="space-y-4">
            <div>
              <label className="text-[12px] font-semibold block mb-2">Card number</label>
              <input className="shen-input" placeholder="1234 5678 9012 3456" />
            </div>
            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="text-[12px] font-semibold block mb-2">Exp. date</label>
                <input className="shen-input" placeholder="MM/YY" />
              </div>
              <div>
                <label className="text-[12px] font-semibold block mb-2">CVV</label>
                <input className="shen-input" placeholder="123" />
              </div>
            </div>
            <div className="flex gap-2">
              <button onClick={() => setShowEditCard(false)} className="shen-btn-primary text-[13px]">Save card</button>
              <button onClick={() => setShowEditCard(false)} className="shen-btn-outline text-[13px]">Cancel</button>
            </div>
          </div>
        )}
      </div>

      {/* Invoices */}
      <div className="shen-card p-6">
        <div className="shen-card-header">Invoices</div>
        <table className="w-full">
          <thead>
            <tr>
              {["Date", "Amount", "Plan", "Status", ""].map((h) => (
                <th key={h} className="shen-table-th">{h}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {invoices.map((inv) => (
              <tr key={inv.date} className="hover:bg-muted/30 transition-colors">
                <td className="shen-table-td font-mono text-[13px]">{inv.date}</td>
                <td className="shen-table-td font-semibold">{inv.amount}</td>
                <td className="shen-table-td">{inv.plan}</td>
                <td className="shen-table-td text-success font-semibold">{inv.status}</td>
                <td className="shen-table-td">
                  <button className="text-[12px] font-semibold hover:underline" style={{ color: "#2f981e" }}>Download</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* End trial modal */}
      {showEndTrialModal && (
        <div className="fixed inset-0 bg-foreground/50 z-50 flex items-center justify-center" onClick={() => setShowEndTrialModal(false)}>
          <div className="bg-card rounded-2xl p-8 max-w-md w-full border border-border shadow-xl" onClick={(e) => e.stopPropagation()}>
            <h3 className="text-lg font-bold mb-3">End your trial?</h3>
            <p className="text-[13px] text-muted-foreground mb-6 leading-relaxed">
              Ending your trial will immediately stop access to Shen AI features. You can restart anytime by choosing a paid plan.
            </p>
            <div className="flex gap-3">
              <button onClick={() => { setIsTrial(false); setShowEndTrialModal(false); }} className="shen-btn border border-destructive/30 text-destructive hover:bg-destructive/10 transition-colors">End trial</button>
              <button onClick={() => setShowEndTrialModal(false)} className="shen-btn-outline">Keep trial</button>
            </div>
          </div>
        </div>
      )}

      {/* Start plan modal */}
      {showStartPlanModal && (
        <div className="fixed inset-0 bg-foreground/50 z-50 flex items-center justify-center" onClick={() => setShowStartPlanModal(false)}>
          <div className="bg-card rounded-2xl p-8 max-w-md w-full border border-border shadow-xl" onClick={(e) => e.stopPropagation()}>
            <h3 className="text-lg font-bold mb-3">Upgrade to {plan.name}</h3>
            <p className="text-[13px] text-muted-foreground mb-4 leading-relaxed">
              You'll be charged €{Math.round(displayTotal).toLocaleString()}{billingCycle === "yearly" ? "/yr" : "/mo"} ({billingCycle}) starting immediately. Your trial will end and you'll get full access.
            </p>
            <div className="bg-muted/50 rounded-xl p-4 mb-6">
              <div className="flex justify-between text-[13px] mb-1">
                <span>{plan.name} plan</span>
                <span className="font-semibold">€{Math.round(plan.price * yearlyDiscount).toLocaleString()}/mo</span>
              </div>
              {extraScans > 0 && (
                <div className="flex justify-between text-[13px]">
                  <span>Extra scans ({extraScans.toLocaleString()})</span>
                  <span className="font-semibold">€{(extraScansCost * yearlyDiscount).toFixed(0)}/mo</span>
                </div>
              )}
              {billingCycle === "yearly" && (
                <div className="flex justify-between text-[13px] mt-2 pt-2 border-t border-border">
                  <span className="font-semibold">Annual total</span>
                  <span className="font-bold">€{Math.round(displayTotal).toLocaleString()}/yr</span>
                </div>
              )}
            </div>
            <div className="flex gap-3">
              <button onClick={() => { setIsTrial(false); setShowStartPlanModal(false); }} className="shen-btn-primary">Confirm upgrade</button>
              <button onClick={() => setShowStartPlanModal(false)} className="shen-btn-outline">Cancel</button>
            </div>
          </div>
        </div>
      )}

      {/* Switch to yearly modal */}
      {showYearlyModal && (
        <div className="fixed inset-0 bg-foreground/50 z-50 flex items-center justify-center" onClick={() => setShowYearlyModal(false)}>
          <div className="bg-card rounded-2xl p-8 max-w-md w-full border border-border shadow-xl" onClick={(e) => e.stopPropagation()}>
            <h3 className="text-lg font-bold mb-3">Switch to yearly billing?</h3>
            <p className="text-[13px] text-muted-foreground mb-4 leading-relaxed">
              You'll save 10% by switching to yearly billing. Your next charge will be for the full year.
            </p>
            <div className="bg-muted/50 rounded-xl p-4 mb-6">
              <div className="flex justify-between text-[13px] mb-1">
                <span>Monthly billing</span>
                <span className="text-muted-foreground">€{Math.round(plan.price + extraScansCost).toLocaleString()}/mo</span>
              </div>
              <div className="flex justify-between text-[13px] mb-1">
                <span className="font-semibold">Yearly billing</span>
                <span className="font-semibold">€{Math.round((plan.price + extraScansCost) * 0.9 * 12).toLocaleString()}/yr</span>
              </div>
              <div className="flex justify-between text-[13px] mt-2 pt-2 border-t border-border">
                <span>You save</span>
                <span className="font-bold" style={{ color: "#2f981e" }}>€{Math.round((plan.price + extraScansCost) * 0.1 * 12).toLocaleString()}/yr</span>
              </div>
            </div>
            <div className="flex gap-3">
              <button onClick={confirmYearly} className="shen-btn-primary">Confirm switch</button>
              <button onClick={() => setShowYearlyModal(false)} className="shen-btn-outline">Keep monthly</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

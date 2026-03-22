import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/tabs";

const USE_CASE_OPTIONS = [
  "Add vitals monitoring to my app / product",
  "Replace my current vitals solution",
  "Build a new health product from scratch",
  "Evaluate for a client / partner project",
  "Research / academic study",
  "Internal tool (employee wellness, screening)",
  "Just exploring",
];

const VITALS_OPTIONS = [
  "Yes, with wearables/devices",
  "Yes, with another camera-based solution",
  "No, this would be new",
  "Not sure yet",
];

const SDK_OPTIONS = [
  "My team",
  "External agency / contractor",
  "I need help with this",
  "Don't know yet",
];

function StepAccount({
  data,
  onChange,
  onNext,
}: {
  data: any;
  onChange: (d: any) => void;
  onNext: () => void;
}) {
  return (
    <div className="w-full max-w-md mx-auto">
      <h1 className="text-2xl font-bold tracking-tight text-center mb-8">
        Create account
      </h1>

      <div className="flex gap-3 mb-8">
        <button className="shen-btn-outline flex-1 flex items-center justify-center gap-2 py-3 rounded-xl text-sm">
          <svg className="w-4 h-4" viewBox="0 0 24 24"><path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92a5.06 5.06 0 01-2.2 3.32v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.1z" fill="#4285F4"/><path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853"/><path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" fill="#FBBC05"/><path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" fill="#EA4335"/></svg>
          Sign up with Google
        </button>
        <button className="shen-btn-outline flex-1 flex items-center justify-center gap-2 py-3 rounded-xl text-sm">
          <svg className="w-4 h-4" viewBox="0 0 24 24"><path d="M11.4 24H0V12.6L11.4 0h1.2v11.4H24v1.2H12.6L1.2 24h10.2z" fill="currentColor"/></svg>
          Sign up with Microsoft
        </button>
      </div>

      <div className="space-y-5">
        <div>
          <label className="text-sm font-medium mb-1.5 block">First name</label>
          <input className="shen-input" value={data.firstName} onChange={(e) => onChange({ ...data, firstName: e.target.value })} />
        </div>
        <div>
          <label className="text-sm font-medium mb-1.5 block">Last name</label>
          <input className="shen-input" value={data.lastName} onChange={(e) => onChange({ ...data, lastName: e.target.value })} />
        </div>
        <div>
          <label className="text-sm font-medium mb-1.5 block">Business email</label>
          <input className="shen-input" type="email" value={data.email} onChange={(e) => onChange({ ...data, email: e.target.value })} />
        </div>
        <div>
          <label className="text-sm font-medium mb-1.5 block">Password</label>
          <input className="shen-input" type="password" value={data.password} onChange={(e) => onChange({ ...data, password: e.target.value })} />
        </div>
      </div>

      <button className="shen-btn-primary w-full mt-8 py-3 text-sm" onClick={onNext}>
        Start free trial
      </button>

      <p className="text-center text-sm text-muted-foreground mt-6">
        Already have an account?{" "}
        <a href="/login" className="text-foreground font-semibold hover:underline">Log in</a>
      </p>

      <p className="text-center text-xs text-muted-foreground mt-4 italic leading-relaxed">
        By creating an account, you agree to our terms and have read and acknowledge the privacy policy.
      </p>
    </div>
  );
}

/* Signup flow #2: email & password first */
function StepSimpleAccount({
  data,
  onChange,
  onNext,
}: {
  data: any;
  onChange: (d: any) => void;
  onNext: () => void;
}) {
  return (
    <div className="w-full max-w-md mx-auto">
      <h1 className="text-2xl font-bold tracking-tight text-center mb-3">
        Get started with Shen AI
      </h1>
      <p className="text-sm text-muted-foreground text-center mb-8">
        Create your account to start your 30-day free trial
      </p>

      <div className="flex gap-3 mb-8">
        <button className="shen-btn-outline flex-1 flex items-center justify-center gap-2 py-3 rounded-xl text-sm">
          <svg className="w-4 h-4" viewBox="0 0 24 24"><path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92a5.06 5.06 0 01-2.2 3.32v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.1z" fill="#4285F4"/><path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853"/><path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" fill="#FBBC05"/><path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" fill="#EA4335"/></svg>
          Google
        </button>
        <button className="shen-btn-outline flex-1 flex items-center justify-center gap-2 py-3 rounded-xl text-sm">
          <svg className="w-4 h-4" viewBox="0 0 24 24"><path d="M11.4 24H0V12.6L11.4 0h1.2v11.4H24v1.2H12.6L1.2 24h10.2z" fill="currentColor"/></svg>
          Microsoft
        </button>
      </div>

      <div className="flex items-center gap-3 mb-6">
        <div className="h-px flex-1 bg-border" />
        <span className="text-xs text-muted-foreground">or continue with email</span>
        <div className="h-px flex-1 bg-border" />
      </div>

      <div className="space-y-5">
        <div>
          <label className="text-sm font-medium mb-1.5 block">Email</label>
          <input className="shen-input" type="email" value={data.email} onChange={(e) => onChange({ ...data, email: e.target.value })} placeholder="you@company.com" />
        </div>
        <div>
          <label className="text-sm font-medium mb-1.5 block">Password</label>
          <input className="shen-input" type="password" value={data.password} onChange={(e) => onChange({ ...data, password: e.target.value })} placeholder="Min 8 characters" />
        </div>
      </div>

      <button className="shen-btn-primary w-full mt-8 py-3 text-sm" onClick={onNext}>
        Create account
      </button>

      <p className="text-center text-sm text-muted-foreground mt-6">
        Already have an account?{" "}
        <a href="/login" className="text-foreground font-semibold hover:underline">Log in</a>
      </p>
      <p className="text-center text-xs text-muted-foreground mt-4 italic leading-relaxed">
        By creating an account, you agree to our terms and have read and acknowledge the privacy policy.
      </p>
    </div>
  );
}

function StepSimpleVerifyEmail({
  email,
  onNext,
}: {
  email: string;
  onNext: () => void;
}) {
  return (
    <div className="w-full max-w-md mx-auto text-center">
      <div className="shen-card p-10">
        <div className="w-16 h-16 rounded-full bg-primary/20 flex items-center justify-center mx-auto mb-5">
          <span className="text-2xl">✉️</span>
        </div>
        <h1 className="text-xl font-bold tracking-tight mb-4">Check your email</h1>
        <p className="text-sm text-muted-foreground leading-relaxed mb-6">
          We've sent a verification link to{" "}
          <span className="font-semibold text-foreground">{email || "your email"}</span>.
          Click the link to verify your account.
        </p>
        <p className="text-sm text-muted-foreground mb-2">
          Didn't get an email? Check your spam folder.
        </p>
        <button className="text-sm font-bold underline text-foreground hover:text-primary transition-colors">
          Resend email
        </button>
      </div>
      <button className="text-xs text-muted-foreground mt-6 hover:text-foreground transition-colors underline" onClick={onNext}>
        Continue (demo) →
      </button>
    </div>
  );
}

function StepSimpleProfile({
  data,
  onChange,
  onNext,
}: {
  data: any;
  onChange: (d: any) => void;
  onNext: () => void;
}) {
  return (
    <div className="w-full max-w-md mx-auto">
      <h1 className="text-2xl font-bold tracking-tight text-center mb-3">Complete your profile</h1>
      <p className="text-sm text-muted-foreground text-center mb-8">
        Help us personalize your experience
      </p>

      <div className="space-y-5">
        <div className="grid grid-cols-2 gap-3">
          <div>
            <label className="text-sm font-medium mb-1.5 block">First name</label>
            <input className="shen-input" value={data.firstName} onChange={(e) => onChange({ ...data, firstName: e.target.value })} />
          </div>
          <div>
            <label className="text-sm font-medium mb-1.5 block">Last name</label>
            <input className="shen-input" value={data.lastName} onChange={(e) => onChange({ ...data, lastName: e.target.value })} />
          </div>
        </div>
        <div>
          <label className="text-sm font-medium mb-1.5 block">Company</label>
          <input className="shen-input" value={data.company || ""} onChange={(e) => onChange({ ...data, company: e.target.value })} />
        </div>
        <SelectField
          label="What do you want to use Shen AI for?"
          options={USE_CASE_OPTIONS}
          value={data.useCase || ""}
          onChange={(v) => onChange({ ...data, useCase: v })}
        />
        <SelectField
          label="Do you currently measure vitals in your product?"
          options={VITALS_OPTIONS}
          value={data.vitals || ""}
          onChange={(v) => onChange({ ...data, vitals: v })}
        />
        <SelectField
          label="Who will integrate the SDK?"
          options={SDK_OPTIONS}
          value={data.sdk || ""}
          onChange={(v) => onChange({ ...data, sdk: v })}
        />
      </div>

      <button className="shen-btn-primary w-full mt-8 py-3 text-sm" onClick={onNext}>
        Continue to plan selection
      </button>
    </div>
  );
}

function SelectField({
  label,
  options,
  value,
  onChange,
}: {
  label: string;
  options: string[];
  value: string;
  onChange: (v: string) => void;
}) {
  const [open, setOpen] = useState(false);
  return (
    <div className="relative">
      <label className="text-sm font-medium mb-1.5 block">{label}</label>
      <button type="button" className="shen-input text-left flex items-center justify-between" onClick={() => setOpen(!open)}>
        <span className={value ? "text-foreground" : "text-muted-foreground"}>{value || "Select..."}</span>
        <span className="text-muted-foreground text-xs">▾</span>
      </button>
      {open && (
        <div className="absolute z-50 w-full mt-1 bg-card border border-border rounded-xl shadow-lg overflow-hidden">
          {options.map((opt) => (
            <button key={opt} className={`w-full text-left px-4 py-2.5 text-sm hover:bg-muted transition-colors ${value === opt ? "bg-primary/10 font-medium" : ""}`} onClick={() => { onChange(opt); setOpen(false); }}>
              {opt}
            </button>
          ))}
        </div>
      )}
    </div>
  );
}

function StepQuestionnaire({ data, onChange, onNext }: { data: any; onChange: (d: any) => void; onNext: () => void }) {
  return (
    <div className="w-full max-w-md mx-auto">
      <h1 className="text-2xl font-bold tracking-tight text-center mb-8">Tell us more</h1>
      <div className="space-y-6">
        <SelectField label="What do you want to use Shen AI for?" options={USE_CASE_OPTIONS} value={data.useCase} onChange={(v) => onChange({ ...data, useCase: v })} />
        <SelectField label="Do you currently measure vitals in your product?" options={VITALS_OPTIONS} value={data.vitals} onChange={(v) => onChange({ ...data, vitals: v })} />
        <SelectField label="Who will integrate the SDK?" options={SDK_OPTIONS} value={data.sdk} onChange={(v) => onChange({ ...data, sdk: v })} />
      </div>
      <p className="text-center text-xs text-muted-foreground mt-8 italic leading-relaxed">
        By creating an account, you agree to our terms and have read and acknowledge the privacy policy.
      </p>
      <button className="shen-btn-primary w-full mt-6 py-3 text-sm" onClick={onNext}>
        Start free trial
      </button>
    </div>
  );
}

function StepCheckEmail({ email, firstName, onNext }: { email: string; firstName: string; onNext: () => void }) {
  return (
    <div className="w-full max-w-md mx-auto text-center">
      <div className="shen-card p-10">
        <h1 className="text-xl font-bold tracking-tight mb-4">Check your email</h1>
        <p className="text-sm text-muted-foreground leading-relaxed mb-6">
          We've sent a message to <span className="font-semibold text-foreground">{email || "your email"}</span> with a link to activate your account.
        </p>
        <p className="text-sm text-muted-foreground mb-2">Didn't get an email? Check out your spam folder.</p>
        <button className="text-sm font-bold underline text-foreground hover:text-primary transition-colors">Resend email.</button>
      </div>
      <div className="mt-8 text-left">
        <p className="text-xs text-muted-foreground mb-2 uppercase tracking-wider font-medium">Email preview</p>
        <div className="shen-card p-8 text-center">
          <div className="inline-flex items-center gap-2 border border-border rounded-lg px-4 py-2 mb-8">
            <span className="text-primary text-sm font-mono">'</span>
            <span className="font-bold text-xs tracking-[-0.3px]">SHEN AI</span>
          </div>
          <h2 className="text-lg font-bold mb-2">Hi {firstName || "{{firstname}}"},</h2>
          <p className="text-sm text-muted-foreground leading-relaxed mb-4">We're thrilled to have you join the Shen AI community!</p>
          <p className="text-sm text-muted-foreground leading-relaxed mb-6">To start exploring all the features we offer, please confirm your email address by clicking the button below.</p>
          <p className="text-sm mb-6">Your login is <span className="font-bold">{email || "{{email}}"}</span></p>
          <button className="shen-btn-primary px-8 py-2.5 text-sm rounded-xl">Confirm email</button>
        </div>
      </div>
      <button className="text-xs text-muted-foreground mt-6 hover:text-foreground transition-colors underline" onClick={onNext}>
        Continue to payment (demo) →
      </button>
    </div>
  );
}

const PLANS = [
  { id: "core", name: "Core", price: 900, markers: 8, description: "Essential vital signs" },
  { id: "professional", name: "Professional", price: 1680, markers: 25, description: "Full health insights" },
];

const SCAN_OPTIONS = [500, 1000, 2000, 5000, 10000];
const EXTRA_SCAN_RATE = 0.10;
const BASE_SCANS = 500;

function StepPayment({ data, onChange }: { data: any; onChange: (d: any) => void }) {
  const navigate = useNavigate();
  const [selectedPlan, setSelectedPlan] = useState("core");
  const [scanCount, setScanCount] = useState(500);
  const [scanDropdownOpen, setScanDropdownOpen] = useState(false);
  const [billingCycle, setBillingCycle] = useState<"monthly" | "yearly">("monthly");
  const [discountCode, setDiscountCode] = useState("");
  const [discountApplied, setDiscountApplied] = useState(false);

  const plan = PLANS.find((p) => p.id === selectedPlan)!;
  const extraScans = Math.max(0, scanCount - BASE_SCANS);
  const extraScansCost = extraScans * EXTRA_SCAN_RATE;
  const yearlyDiscount = billingCycle === "yearly" ? 0.9 : 1;
  const totalMonthly = (plan.price + extraScansCost) * yearlyDiscount;

  const applyDiscount = () => {
    if (discountCode.trim()) setDiscountApplied(true);
  };

  return (
    <div className="w-full max-w-4xl mx-auto">
      <div className="grid grid-cols-1 md:grid-cols-7 gap-6 items-start">
        <div className="md:col-span-4 space-y-6">
          <div>
            <h1 className="text-2xl font-bold tracking-tight mb-2">Unlock AI health monitoring</h1>
            <p className="text-sm text-muted-foreground mb-4">
              Your card will be charged after your 30-day free trial unless you cancel.
            </p>
          </div>
          <div className="space-y-4">
            <div>
              <label className="text-sm font-medium mb-1.5 block">Card number</label>
              <input className="shen-input" placeholder="1234 5678 9012 3456" />
            </div>
            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="text-sm font-medium mb-1.5 block">Exp. date</label>
                <input className="shen-input" placeholder="MM/YY" />
              </div>
              <div>
                <label className="text-sm font-medium mb-1.5 block">CVV</label>
                <input className="shen-input" placeholder="123" />
              </div>
            </div>
          </div>

          <div>
            <h2 className="text-lg font-semibold mb-4">Contact address</h2>
            <div className="space-y-4">
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="text-sm font-medium mb-1.5 block">First name</label>
                  <input className="shen-input" defaultValue={data.firstName} />
                </div>
                <div>
                  <label className="text-sm font-medium mb-1.5 block">Last name</label>
                  <input className="shen-input" defaultValue={data.lastName} />
                </div>
              </div>
              <div>
                <label className="text-sm font-medium mb-1.5 block">Street</label>
                <input className="shen-input" />
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="text-sm font-medium mb-1.5 block">Apt, unit, suite</label>
                  <input className="shen-input" />
                </div>
                <div>
                  <label className="text-sm font-medium mb-1.5 block">City</label>
                  <input className="shen-input" />
                </div>
              </div>
              <div className="grid grid-cols-3 gap-3">
                <div>
                  <label className="text-sm font-medium mb-1.5 block">Country</label>
                  <input className="shen-input" />
                </div>
                <div>
                  <label className="text-sm font-medium mb-1.5 block">State</label>
                  <input className="shen-input" />
                </div>
                <div>
                  <label className="text-sm font-medium mb-1.5 block">Postal code</label>
                  <input className="shen-input" />
                </div>
              </div>
            </div>
          </div>

          <div>
            <h2 className="text-lg font-semibold mb-4">Tax settings</h2>
            <div>
              <label className="text-sm font-medium mb-1.5 block">Registered VAT/GST/Tax ID</label>
              <input className="shen-input" />
            </div>
          </div>
        </div>

        {/* Right: Summary */}
        <div className="md:col-span-3">
          <div className="shen-card p-6 sticky top-8">
            <h2 className="text-lg font-semibold mb-5">Purchase summary</h2>

            {/* Billing cycle toggle */}
            <div className="mb-5">
              <label className="text-xs font-medium text-muted-foreground uppercase tracking-wider mb-2 block">Billing cycle</label>
              <div className="grid grid-cols-2 gap-2">
                <button
                  onClick={() => setBillingCycle("monthly")}
                  className={`p-2.5 rounded-xl border-2 transition-all text-sm text-center ${billingCycle === "monthly" ? "border-primary bg-primary/5" : "border-border hover:border-muted-foreground/30"}`}
                >
                  <div className="font-semibold">Monthly</div>
                </button>
                <button
                  onClick={() => setBillingCycle("yearly")}
                  className={`p-2.5 rounded-xl border-2 transition-all text-sm text-center relative ${billingCycle === "yearly" ? "border-primary bg-primary/5" : "border-border hover:border-muted-foreground/30"}`}
                >
                  <div className="font-semibold">Yearly</div>
                  <div className="text-xs text-primary font-semibold">Save 10%</div>
                </button>
              </div>
            </div>

            {/* Plan selector */}
            <div className="space-y-2 mb-5">
              <label className="text-xs font-medium text-muted-foreground uppercase tracking-wider">Plan</label>
              <div className="grid grid-cols-2 gap-2">
                {PLANS.map((p) => {
                  const displayPrice = Math.round(p.price * yearlyDiscount);
                  const yearlyTotal = Math.round(p.price * 0.9 * 12);
                  return (
                    <button
                      key={p.id}
                      onClick={() => setSelectedPlan(p.id)}
                      className={`text-left p-3 rounded-xl border-2 transition-all text-sm ${selectedPlan === p.id ? "border-primary bg-primary/5" : "border-border hover:border-muted-foreground/30"}`}
                    >
                      <div className="font-semibold">{p.name}</div>
                      {billingCycle === "yearly" ? (
                        <div className="text-muted-foreground text-xs mt-0.5">€{yearlyTotal.toLocaleString()}/yr <span className="opacity-60">(€{displayPrice.toLocaleString()}/mo × 12)</span></div>
                      ) : (
                        <div className="text-muted-foreground text-xs mt-0.5">€{displayPrice.toLocaleString()}/mo</div>
                      )}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Scan selector */}
            <div className="mb-5 relative">
              <label className="text-xs font-medium text-muted-foreground uppercase tracking-wider mb-1.5 block">Scans included</label>
              <button type="button" className="shen-input text-left flex items-center justify-between w-full text-sm" onClick={() => setScanDropdownOpen(!scanDropdownOpen)}>
                <span>{scanCount.toLocaleString()} scans</span>
                <span className="text-muted-foreground text-xs">▾</span>
              </button>
              {scanDropdownOpen && (
                <div className="absolute z-50 w-full mt-1 bg-card border border-border rounded-xl shadow-lg overflow-hidden">
                  {SCAN_OPTIONS.map((count) => (
                    <button key={count} className={`w-full text-left px-4 py-2.5 text-sm hover:bg-muted transition-colors ${scanCount === count ? "bg-primary/10 font-medium" : ""}`} onClick={() => { setScanCount(count); setScanDropdownOpen(false); }}>
                      {count.toLocaleString()} scans
                      {count > BASE_SCANS && <span className="text-muted-foreground ml-2">(+€{((count - BASE_SCANS) * EXTRA_SCAN_RATE).toFixed(0)}/mo)</span>}
                    </button>
                  ))}
                </div>
              )}
            </div>

            {/* Discount code */}
            <div className="mb-5">
              <label className="text-xs font-medium text-muted-foreground uppercase tracking-wider mb-1.5 block">Discount code</label>
              <div className="flex gap-2">
                <input
                  className="shen-input text-sm flex-1"
                  placeholder="Enter code"
                  value={discountCode}
                  onChange={(e) => { setDiscountCode(e.target.value); setDiscountApplied(false); }}
                />
                <button onClick={applyDiscount} className="shen-btn-outline px-3 py-2 text-xs">Apply</button>
              </div>
              {discountApplied && (
                <p className="text-xs text-success font-semibold mt-1.5">✓ Discount code applied</p>
              )}
            </div>

            {/* Line items */}
            <div className="space-y-4 text-sm">
              <div className="flex justify-between">
                <div>
                  <div className="font-semibold">{plan.name} plan</div>
                  <div className="text-foreground text-xs mt-0.5">{BASE_SCANS} scans included</div>
                  <div className="text-foreground text-xs">{plan.markers} health markers</div>
                  {billingCycle === "yearly" && <div className="text-foreground text-xs font-semibold mt-0.5">10% yearly discount</div>}
                </div>
                {billingCycle === "yearly" ? (
                  <div className="text-right">
                    <div className="font-semibold">€{Math.round(plan.price * yearlyDiscount * 12).toLocaleString()}/yr</div>
                    <div className="text-muted-foreground text-xs">€{Math.round(plan.price * yearlyDiscount).toLocaleString()}/mo × 12</div>
                  </div>
                ) : (
                  <div className="font-semibold">€{Math.round(plan.price).toLocaleString()}/mo</div>
                )}
              </div>

              {extraScans > 0 && (
                <div className="border-t border-border pt-3 flex justify-between">
                  <div>
                    <span className="font-semibold">Additional scans</span>
                    <div className="text-muted-foreground text-xs mt-0.5">{extraScans.toLocaleString()} × €{EXTRA_SCAN_RATE.toFixed(2)}</div>
                  </div>
                  {billingCycle === "yearly" ? (
                    <div className="text-right">
                      <div className="font-semibold">€{Math.round(extraScansCost * yearlyDiscount * 12).toLocaleString()}/yr</div>
                      <div className="text-muted-foreground text-xs">€{Math.round(extraScansCost * yearlyDiscount).toLocaleString()}/mo × 12</div>
                    </div>
                  ) : (
                    <div className="font-semibold">€{Math.round(extraScansCost).toLocaleString()}/mo</div>
                  )}
                </div>
              )}

              <div className="border-t border-border pt-3 flex justify-between text-base">
                <div className="font-bold">Due today</div>
                <div className="font-bold">€0.00</div>
              </div>
              <div className="flex justify-between items-baseline text-sm mt-1">
                <span className="font-semibold text-foreground">After trial ({billingCycle})</span>
                {billingCycle === "yearly" ? (
                  <span className="font-bold text-lg text-foreground">€{Math.round(totalMonthly * 12).toLocaleString()}/yr</span>
                ) : (
                  <span className="font-bold text-lg text-foreground">€{Math.round(totalMonthly).toLocaleString()}/mo</span>
                )}
              </div>
            </div>

            <p className="text-[11px] text-muted-foreground mt-5 leading-relaxed">
              By selecting "Start free trial", I authorize Shen AI to charge my payment method after the 30-day trial at €{billingCycle === "yearly" ? `${Math.round(totalMonthly * 12).toLocaleString()}/yr` : `${Math.round(totalMonthly).toLocaleString()}/mo`} plus tax. I can cancel anytime via account settings. I agree to the terms and privacy policy.
            </p>

            <button className="shen-btn-primary w-full mt-5 py-3 text-sm" onClick={() => navigate("/")}>
              Start free trial
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

const STEPS_FLOW1 = [
  { value: "account", label: "Create account" },
  { value: "questionnaire", label: "Tell us more" },
  { value: "email", label: "Verify email" },
  { value: "payment", label: "Start trial" },
];

const STEPS_FLOW2 = [
  { value: "simple-account", label: "Create account" },
  { value: "simple-verify", label: "Verify email" },
  { value: "simple-profile", label: "Complete profile" },
  { value: "simple-payment", label: "Start trial" },
];

export default function Signup() {
  const [flow, setFlow] = useState<1 | 2>(1);
  const [activeTab, setActiveTab] = useState(flow === 1 ? "account" : "simple-account");
  const [accountData, setAccountData] = useState({
    firstName: "",
    lastName: "",
    email: "",
    password: "",
    company: "",
    useCase: "",
    vitals: "",
    sdk: "",
  });
  const [questionnaireData, setQuestionnaireData] = useState({
    useCase: "",
    vitals: "",
    sdk: "",
  });

  const steps = flow === 1 ? STEPS_FLOW1 : STEPS_FLOW2;

  const switchFlow = (f: 1 | 2) => {
    setFlow(f);
    setActiveTab(f === 1 ? "account" : "simple-account");
  };

  return (
    <div className="min-h-screen bg-background flex flex-col items-center px-4 py-12">
      <div className="flex items-center gap-2 mb-6">
        <span className="text-primary text-lg font-mono">'</span>
        <span className="font-bold text-[15px] tracking-[-0.3px]">Shen AI</span>
      </div>

      {/* Flow switcher */}
      <div className="flex gap-2 mb-8">
        <button
          onClick={() => switchFlow(1)}
          className={`text-[11px] px-3 py-1.5 rounded-lg border transition-all font-medium ${flow === 1 ? "bg-foreground text-background border-foreground" : "border-border text-muted-foreground hover:text-foreground"}`}
        >
          Flow 1: Full
        </button>
        <button
          onClick={() => switchFlow(2)}
          className={`text-[11px] px-3 py-1.5 rounded-lg border transition-all font-medium ${flow === 2 ? "bg-foreground text-background border-foreground" : "border-border text-muted-foreground hover:text-foreground"}`}
        >
          Flow 2: Quick
        </button>
      </div>

      <Tabs value={activeTab} className="w-full max-w-3xl" onValueChange={(v) => setActiveTab(v)}>
        {/* Journey indicator */}
        <div className="flex items-center justify-center gap-0 mb-10 w-full max-w-md mx-auto">
          {steps.map((step, i) => {
            const activeIndex = steps.findIndex(s => s.value === activeTab);
            const isCompleted = i < activeIndex;
            const isActive = i === activeIndex;
            return (
              <div key={step.value} className="flex items-center flex-1 last:flex-none">
                <div className="flex flex-col items-center gap-1.5">
                  <div className={`w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold transition-all ${isCompleted ? 'bg-primary text-primary-foreground' : isActive ? 'bg-primary text-primary-foreground ring-4 ring-primary/20' : 'bg-muted text-muted-foreground'}`}>
                    {isCompleted ? '✓' : i + 1}
                  </div>
                  <span className={`text-[11px] font-medium whitespace-nowrap ${isActive ? 'text-foreground' : 'text-muted-foreground'}`}>{step.label}</span>
                </div>
                {i < steps.length - 1 && <div className={`h-[2px] flex-1 mx-2 mt-[-18px] transition-all ${isCompleted ? 'bg-primary' : 'bg-border'}`} />}
              </div>
            );
          })}
        </div>

        {/* Flow 1 */}
        <TabsContent value="account">
          <StepAccount data={accountData} onChange={setAccountData} onNext={() => {}} />
        </TabsContent>
        <TabsContent value="questionnaire">
          <StepQuestionnaire data={questionnaireData} onChange={setQuestionnaireData} onNext={() => {}} />
        </TabsContent>
        <TabsContent value="email">
          <StepCheckEmail email={accountData.email || "demo@example.com"} firstName={accountData.firstName} onNext={() => {}} />
        </TabsContent>
        <TabsContent value="payment">
          <StepPayment data={accountData} onChange={setAccountData} />
        </TabsContent>

        {/* Flow 2 */}
        <TabsContent value="simple-account">
          <StepSimpleAccount data={accountData} onChange={setAccountData} onNext={() => {}} />
        </TabsContent>
        <TabsContent value="simple-verify">
          <StepSimpleVerifyEmail email={accountData.email || "demo@example.com"} onNext={() => {}} />
        </TabsContent>
        <TabsContent value="simple-profile">
          <StepSimpleProfile data={accountData} onChange={setAccountData} onNext={() => {}} />
        </TabsContent>
        <TabsContent value="simple-payment">
          <StepPayment data={accountData} onChange={setAccountData} />
        </TabsContent>

        {/* Tabs at bottom */}
        <TabsList className="grid w-full mt-10" style={{ gridTemplateColumns: `repeat(${steps.length}, 1fr)` }}>
          {steps.map((s) => (
            <TabsTrigger key={s.value} value={s.value}>{s.label}</TabsTrigger>
          ))}
        </TabsList>
      </Tabs>
    </div>
  );
}

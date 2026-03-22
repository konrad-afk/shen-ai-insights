import { useState, useRef } from "react";

const onboardingVideos = [
  { title: "Customer portal walkthrough", description: "Get to know the Shen AI customer portal — how to navigate it, manage licenses, and monitor SDK usage.", duration: "8 min" },
  { title: "Technical documentation", description: "A guide to navigating our developer documentation and finding the most relevant resources for your integration.", duration: "6 min" },
  { title: "Remote configuration", description: "Learn how remote configuration allows you to define and manage SDK settings centrally — without releasing a new app version.", duration: "10 min" },
  { title: "SDK initialization guide", description: "Step-by-step walkthrough of initializing the Shen AI SDK on Android, iOS, and Web platforms.", duration: "12 min" },
  { title: "Health markers overview", description: "Understanding the health markers available in the SDK and how to configure them for your use case.", duration: "7 min" },
  { title: "GDPR & compliance", description: "Everything you need to know about implementing proper consent flows and legal disclaimers.", duration: "9 min" },
  { title: "Analytics & reporting", description: "How to use the analytics dashboard to monitor scan performance and user engagement.", duration: "5 min" },
  { title: "White-label customization", description: "Customize the SDK's look and feel to match your brand identity and app design.", duration: "8 min" },
];

interface CheckSection { title: string; items: { label: string; info?: string }[]; }

const checklistSections: CheckSection[] = [
  { title: "Documentation", items: [
    { label: "Review the technical documentation at developer.shen.ai and ensure all requirements are met before integrating the SDK." },
    { label: "Review the legal requirements and disclaimers to ensure compliance with GDPR, video measurement disclaimers, and app store guidelines." },
  ]},
  { title: "GDPR information clause & consent", items: [
    { label: "Add a GDPR information clause and obtain user consent." },
    { label: "Include consent acknowledgement: a clear confirmation of the user's consent." },
    { label: "Include required consent locations: specific app sections where consent must be requested." },
  ]},
  { title: "Video measurement disclaimer", items: [
    { label: "Include a disclaimer for video measurements." },
    { label: "Highlight that the SDK is not a medical device and is intended for informational purposes only." },
    { label: "Ensure the disclaimer adheres to the recommended measurement disclaimer content." },
    { label: "Place disclaimers in key areas of your app as outlined in the guidelines." },
  ]},
  { title: "App store disclaimers (ASO)", items: [
    { label: "Ensure that the app's description in Google Play and Apple App Store contains appropriate information about the SDK's purpose and limitations." },
  ]},
  { title: "Final check", items: [
    { label: "Submit the SDK integration to Shen AI for review." },
    { label: "Submit the app's store description (ASO) to Shen AI for review." },
  ]},
];

const useCaseTemplates = [
  { category: "Telehealth", title: "Remote patient monitoring", description: "Non-invasive vital monitoring for remote triage and continuous patient care without specialized hardware.", markers: ["Heart rate", "Blood pressure", "HRV"] },
  { category: "Telehealth", title: "Virtual triage assessment", description: "Objective vital sign data to support clinical decision-making during virtual consultations.", markers: ["Heart rate", "Blood pressure", "Stress index"] },
  { category: "Corporate wellness", title: "Employee wellness checks", description: "Daily or weekly health monitoring for workforce wellbeing programs with stress and fatigue tracking.", markers: ["Heart rate", "HRV", "Stress index"] },
  { category: "Corporate wellness", title: "Workplace stress management", description: "Real-time stress level monitoring with personalized recommendations for high-pressure environments.", markers: ["HRV", "Stress index", "Heart rate"] },
  { category: "Insurance", title: "Life insurance underwriting", description: "Streamlined health assessments for faster policy decisions with objective biometric data.", markers: ["Heart rate", "Blood pressure", "HRV"] },
  { category: "Insurance", title: "Simplified issue underwriting", description: "Enable instant policy issuance by capturing key health data during the application process.", markers: ["Heart rate", "Blood pressure", "BMI"] },
  { category: "Mobile health", title: "Fitness vitals tracking", description: "Comprehensive health metrics for fitness and wellness apps without wearable dependency.", markers: ["Heart rate", "HRV", "Breathing rate"] },
  { category: "Mobile health", title: "Mental wellness integration", description: "Biometric stress and anxiety indicators for meditation and mental health applications.", markers: ["HRV", "Stress index", "Heart rate"] },
  { category: "Automotive", title: "Driver fatigue detection", description: "Real-time driver alertness monitoring using in-cabin cameras for fleet safety.", markers: ["Heart rate", "HRV", "Stress index"] },
  { category: "Senior living", title: "Proactive resident wellness", description: "Non-invasive daily health monitoring for residents in senior living communities.", markers: ["Heart rate", "Blood pressure", "Breathing rate"] },
  { category: "Pharmacy & retail", title: "In-store health kiosks", description: "Quick, self-service health screenings for pharmacy customers to drive engagement.", markers: ["Blood pressure", "Heart rate", "BMI"] },
  { category: "Clinical trials", title: "Participant pre-screening", description: "Remotely pre-screen clinical trial participants to assess eligibility and reduce costs.", markers: ["Blood pressure", "Heart rate", "HRV"] },
  { category: "Gaming & esports", title: "Peak performance training", description: "Real-time stress and fatigue monitoring for competitive gamers and streamers.", markers: ["Stress index", "HRV", "Heart rate"] },
  { category: "Education", title: "Student stress monitoring", description: "Help schools identify students at risk of burnout through anonymous aggregate stress data.", markers: ["Stress index", "HRV", "Heart rate"] },
  { category: "Occupational health", title: "Fit-for-duty assessments", description: "Quick, non-invasive health checks before shifts for safety-sensitive tasks.", markers: ["Heart rate", "Stress index", "HRV"] },
];

const useCaseCategories = [...new Set(useCaseTemplates.map((t) => t.category))];

export default function GettingStarted() {
  const [checked, setChecked] = useState<Record<string, boolean>>({});
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null);
  const sliderRef = useRef<HTMLDivElement>(null);

  const toggleCheck = (key: string) => setChecked((prev) => ({ ...prev, [key]: !prev[key] }));
  const totalItems = checklistSections.reduce((a, s) => a + s.items.length, 0);
  const checkedCount = Object.values(checked).filter(Boolean).length;
  const filteredTemplates = selectedCategory ? useCaseTemplates.filter((t) => t.category === selectedCategory) : useCaseTemplates;

  const scrollSlider = (dir: "left" | "right") => {
    if (sliderRef.current) {
      sliderRef.current.scrollBy({ left: dir === "left" ? -320 : 320, behavior: "smooth" });
    }
  };

  return (
    <div>
      <div className="flex items-center justify-between mb-8">
        <div>
          <h2 className="text-xl font-bold tracking-[-0.5px] mb-2">Getting started</h2>
          <p className="text-muted-foreground text-[14px]">Everything you need to integrate the Shen AI SDK</p>
        </div>
      </div>

      {/* Onboarding videos — slider */}
      <div className="shen-card p-6 mb-6">
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-2">
            <span className="text-lg">🎥</span>
            <span className="text-[15px] font-bold tracking-[-0.3px]">Knowledge base</span>
          </div>
          <div className="flex gap-2">
            <button onClick={() => scrollSlider("left")} className="w-8 h-8 rounded-lg border border-border flex items-center justify-center text-muted-foreground hover:text-foreground hover:border-foreground/30 transition-all">←</button>
            <button onClick={() => scrollSlider("right")} className="w-8 h-8 rounded-lg border border-border flex items-center justify-center text-muted-foreground hover:text-foreground hover:border-foreground/30 transition-all">→</button>
          </div>
        </div>
        <p className="text-[13px] text-muted-foreground leading-relaxed mb-4">
          Videos and guides to help you get started with integrating Shen AI.
        </p>
        <div ref={sliderRef} className="flex gap-4 overflow-x-auto pb-2 scrollbar-hide" style={{ scrollSnapType: "x mandatory" }}>
          {onboardingVideos.map((v, i) => (
            <div key={i} className="min-w-[280px] max-w-[280px] border border-border rounded-xl p-4 hover:border-primary/40 transition-colors group cursor-pointer shrink-0" style={{ scrollSnapAlign: "start" }}>
              <div className="aspect-video bg-muted/50 rounded-lg mb-3 flex items-center justify-center">
                <div className="w-10 h-10 rounded-full bg-foreground/10 flex items-center justify-center group-hover:bg-primary/20 transition-colors">
                  <span className="text-foreground/60 group-hover:text-primary text-sm transition-colors">▶</span>
                </div>
              </div>
              <div className="flex items-center justify-between mb-1.5">
                <span className="text-[13px] font-semibold">{v.title}</span>
                <span className="text-[11px] text-muted-foreground font-mono">{v.duration}</span>
              </div>
              <p className="text-[12px] text-muted-foreground leading-relaxed">{v.description}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Checklist */}
      <div className="shen-card p-6 mb-6">
        <div className="flex items-center justify-between mb-5">
          <div>
            <span className="text-[15px] font-bold tracking-[-0.3px]">SDK integration checklist</span>
            <p className="text-[12px] text-muted-foreground mt-1">Track your progress through the integration steps</p>
          </div>
          <div className="flex items-center gap-3">
            <div className="flex items-center gap-2">
              <div className="w-24 h-1.5 bg-muted rounded-full overflow-hidden">
                <div className="h-full bg-primary rounded-full transition-all duration-300" style={{ width: `${totalItems > 0 ? (checkedCount / totalItems) * 100 : 0}%` }} />
              </div>
              <span className="font-mono text-[11px] text-muted-foreground">{checkedCount}/{totalItems}</span>
            </div>
          </div>
        </div>
        <div className="space-y-6">
          {checklistSections.map((section) => (
            <div key={section.title}>
              <h3 className="text-[12px] font-bold uppercase tracking-[1.2px] text-muted-foreground mb-3 pb-2 border-b border-border">{section.title}</h3>
              <div className="space-y-1">
                {section.items.map((item, idx) => {
                  const key = `${section.title}-${idx}`;
                  const isChecked = checked[key] || false;
                  return (
                    <label key={key} className="flex items-start gap-3 py-2 px-2 rounded-lg cursor-pointer hover:bg-muted/40 transition-colors">
                      <input type="checkbox" checked={isChecked} onChange={() => toggleCheck(key)} className="mt-0.5 w-4 h-4 rounded border-border accent-primary shrink-0" />
                      <span className={`text-[13px] leading-relaxed transition-colors ${isChecked ? "text-muted-foreground line-through" : ""}`}>{item.label}</span>
                    </label>
                  );
                })}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Contact */}
      <div className="shen-card p-5 mb-6 bg-muted/30">
        <p className="text-[13px] text-muted-foreground">Contact: <a href="mailto:sdksupport@shen.ai" className="font-semibold hover:underline" style={{ color: "#2f981e" }}>sdksupport@shen.ai</a></p>
      </div>

      {/* Use case templates */}
      <div className="shen-card p-6">
        <div className="flex items-center justify-between mb-5">
          <div>
            <span className="text-[15px] font-bold tracking-[-0.3px]">Use case templates</span>
            <p className="text-[12px] text-muted-foreground mt-1">Explore how Shen AI powers health applications across industries</p>
          </div>
        </div>
        <div className="flex flex-wrap gap-2 mb-5">
          <button onClick={() => setSelectedCategory(null)}
            className={`text-[11px] px-3 py-1.5 rounded-lg border transition-all font-medium ${!selectedCategory ? "bg-foreground text-background border-foreground" : "border-border text-muted-foreground hover:text-foreground"}`}>
            All
          </button>
          {useCaseCategories.map((cat) => (
            <button key={cat} onClick={() => setSelectedCategory(cat)}
              className={`text-[11px] px-3 py-1.5 rounded-lg border transition-all font-medium ${selectedCategory === cat ? "bg-foreground text-background border-foreground" : "border-border text-muted-foreground hover:text-foreground"}`}>
              {cat}
            </button>
          ))}
        </div>
        <div className="grid grid-cols-3 gap-4">
          {filteredTemplates.map((t, i) => (
            <div key={i} className="border border-border rounded-xl p-5 hover:border-primary/40 hover:shadow-sm transition-all cursor-pointer">
              <span className="shen-tag bg-muted text-muted-foreground mb-3 inline-block">{t.category}</span>
              <h4 className="text-[14px] font-semibold mb-2">{t.title}</h4>
              <p className="text-[12px] text-muted-foreground leading-relaxed mb-3">{t.description}</p>
              <div className="flex flex-wrap gap-1.5">
                {t.markers.map((m) => (
                  <span key={m} className="text-[10px] px-2 py-0.5 rounded bg-primary/10 text-primary-foreground font-medium">{m}</span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

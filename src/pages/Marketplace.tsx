import { useState } from "react";

interface Integration {
  id: string;
  name: string;
  description: string;
  category: string;
  status: "connected" | "available";
  logo: string;
}

const INTEGRATIONS: Integration[] = [
  // Wearables & Devices
  { id: "rook", name: "Rook", description: "Unified health data API for wearables and fitness trackers", category: "Wearables & Devices", status: "available", logo: "⌚" },
  { id: "thryve", name: "Thryve", description: "Wearable data integration platform with 200+ device support", category: "Wearables & Devices", status: "available", logo: "📱" },
  { id: "garmin", name: "Garmin Health", description: "Access Garmin wearable health and fitness data", category: "Wearables & Devices", status: "available", logo: "🏃" },
  { id: "fitbit", name: "Fitbit Web API", description: "Connect Fitbit device data for health tracking", category: "Wearables & Devices", status: "available", logo: "💪" },
  { id: "apple-health", name: "Apple HealthKit", description: "Integrate Apple Health data from iPhone and Apple Watch", category: "Wearables & Devices", status: "available", logo: "🍎" },
  { id: "samsung", name: "Samsung Health", description: "Access Samsung Health data from Galaxy devices", category: "Wearables & Devices", status: "available", logo: "📊" },

  // Health Platforms
  { id: "momentum", name: "Momentum.io", description: "Revenue intelligence and deal health scoring platform", category: "Health Platforms", status: "available", logo: "🚀" },
  { id: "validic", name: "Validic", description: "Enterprise health data platform for remote monitoring", category: "Health Platforms", status: "available", logo: "🏥" },
  { id: "human-api", name: "Human API", description: "Consumer health data network for clinical and wellness data", category: "Health Platforms", status: "available", logo: "🧬" },
  { id: "terra", name: "Terra API", description: "Unified API for health and fitness wearable data", category: "Health Platforms", status: "available", logo: "🌍" },

  // Data & Analytics
  { id: "google-fit", name: "Google Fit", description: "Access Google Fit activity and health metrics", category: "Data & Analytics", status: "available", logo: "📈" },
  { id: "webhook", name: "Webhooks", description: "Send real-time health data events to your endpoints", category: "Data & Analytics", status: "connected", logo: "🔗" },
  { id: "s3", name: "AWS S3", description: "Export health data to Amazon S3 buckets", category: "Data & Analytics", status: "available", logo: "☁️" },
  { id: "bigquery", name: "Google BigQuery", description: "Stream health analytics data to BigQuery", category: "Data & Analytics", status: "available", logo: "🗄️" },

  // Communication
  { id: "slack", name: "Slack", description: "Get health alerts and reports in Slack channels", category: "Communication", status: "available", logo: "💬" },
  { id: "teams", name: "Microsoft Teams", description: "Receive notifications and reports in Teams", category: "Communication", status: "available", logo: "👥" },
];

const CATEGORIES = [...new Set(INTEGRATIONS.map((i) => i.category))];

export default function Marketplace() {
  const [search, setSearch] = useState("");
  const [integrations, setIntegrations] = useState(INTEGRATIONS);

  const filtered = integrations.filter(
    (i) =>
      i.name.toLowerCase().includes(search.toLowerCase()) ||
      i.description.toLowerCase().includes(search.toLowerCase())
  );

  const toggleConnect = (id: string) => {
    setIntegrations((prev) =>
      prev.map((i) =>
        i.id === id
          ? { ...i, status: i.status === "connected" ? "available" : "connected" }
          : i
      )
    );
  };

  return (
    <div>
      <div className="flex items-start justify-between mb-8">
        <div>
          <h1 className="text-2xl font-bold tracking-tight">Marketplace</h1>
          <p className="text-sm text-muted-foreground mt-1">
            Connect third-party platforms and extend your health monitoring capabilities.
          </p>
        </div>
        <div className="flex items-center gap-3">
          <span className="text-xs text-muted-foreground">
            {integrations.filter((i) => i.status === "connected").length} connected
          </span>
        </div>
      </div>

      <input
        className="shen-input max-w-sm mb-8"
        placeholder="Search integrations..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />

      {CATEGORIES.map((category) => {
        const items = filtered.filter((i) => i.category === category);
        if (items.length === 0) return null;
        return (
          <div key={category} className="mb-10">
            <h2 className="shen-card-header">{category}</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {items.map((integration) => (
                <div
                  key={integration.id}
                  className="shen-card p-5 flex flex-col justify-between hover:shadow-md transition-shadow"
                >
                  <div>
                    <div className="flex items-center gap-3 mb-3">
                      <span className="text-2xl">{integration.logo}</span>
                      <div>
                        <h3 className="font-semibold text-sm">{integration.name}</h3>
                        {integration.status === "connected" && (
                          <span className="shen-tag bg-primary text-primary-foreground">connected</span>
                        )}
                      </div>
                    </div>
                    <p className="text-xs text-muted-foreground leading-relaxed mb-4">
                      {integration.description}
                    </p>
                  </div>
                  <button
                    onClick={() => toggleConnect(integration.id)}
                    className={
                      integration.status === "connected"
                        ? "shen-btn-outline w-full py-2 text-xs"
                        : "shen-btn-primary w-full py-2 text-xs"
                    }
                  >
                    {integration.status === "connected" ? "Disconnect" : "Connect"}
                  </button>
                </div>
              ))}
            </div>
          </div>
        );
      })}
    </div>
  );
}

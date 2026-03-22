import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import DashboardLayout from "./components/DashboardLayout";
import Dashboard from "./pages/Dashboard";
import Integrations from "./pages/Integrations";
import Referral from "./pages/Referral";
import Team from "./pages/Team";
import ApiKeys from "./pages/ApiKeys";
import Analytics from "./pages/Analytics";
import Marketplace from "./pages/Marketplace";
import Playground from "./pages/Playground";
import Changelog from "./pages/Changelog";
import GettingStarted from "./pages/GettingStarted";
import CustomEvents from "./pages/CustomEvents";
import Settings from "./pages/Settings";
import Billing from "./pages/Billing";
import Support from "./pages/Support";
import NotFound from "./pages/NotFound";
import Signup from "./pages/Signup";

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <Toaster />
      <Sonner />
      <BrowserRouter>
        <Routes>
          <Route path="/signup" element={<Signup />} />
          <Route element={<DashboardLayout />}>
            <Route path="/" element={<Dashboard />} />
            <Route path="/integrations" element={<Integrations />} />
            <Route path="/marketplace" element={<Marketplace />} />
            <Route path="/referral" element={<Referral />} />
            <Route path="/team" element={<Team />} />
            <Route path="/sdk-keys" element={<ApiKeys />} />
            <Route path="/analytics" element={<Analytics />} />
            <Route path="/getting-started" element={<GettingStarted />} />
            <Route path="/custom-events" element={<CustomEvents />} />
            <Route path="/playground" element={<Playground />} />
            <Route path="/changelog" element={<Changelog />} />
            <Route path="/settings" element={<Settings />} />
            <Route path="/billing" element={<Billing />} />
            <Route path="/support" element={<Support />} />
          </Route>
          <Route path="*" element={<NotFound />} />
        </Routes>
      </BrowserRouter>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;

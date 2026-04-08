import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Index from "./pages/Index";
import HospitalDashboard from "./pages/hospital/HospitalDashboard";
import CheckEligibility from "./pages/hospital/CheckEligibility";
import OPDTransaction from "./pages/hospital/OPDTransaction";
import IPDPreAuth from "./pages/hospital/IPDPreAuth";
import BackofficeDashboard from "./pages/backoffice/BackofficeDashboard";
import MemberSearch from "./pages/backoffice/MemberSearch";
import ClaimWizard from "./pages/backoffice/ClaimWizard";
import DesignSystem from "./pages/backoffice/DesignSystem";
import HRDashboard from "./pages/hr/HRDashboard";
import EmployeeDashboard from "./pages/employee/EmployeeDashboard";
import NotFound from "./pages/NotFound";

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <Toaster />
      <Sonner />
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Index />} />
          {/* Hospital Portal */}
          <Route path="/hospital" element={<HospitalDashboard />} />
          <Route path="/hospital/eligibility" element={<CheckEligibility />} />
          <Route path="/hospital/opd" element={<OPDTransaction />} />
           <Route path="/hospital/ipd" element={<IPDPreAuth />} />
           <Route path="/hospital/*" element={<HospitalDashboard />} />
          {/* Back Office Portal */}
          <Route path="/backoffice" element={<BackofficeDashboard />} />
          <Route path="/backoffice/members" element={<MemberSearch />} />
          <Route path="/backoffice/claim-wizard" element={<ClaimWizard />} />
          <Route path="/backoffice/design-system" element={<DesignSystem />} />
          <Route path="/backoffice/*" element={<BackofficeDashboard />} />
          {/* HR Portal */}
          <Route path="/hr" element={<HRDashboard />} />
          <Route path="/hr/*" element={<HRDashboard />} />
          {/* Employee Portal */}
          <Route path="/employee" element={<EmployeeDashboard />} />
          <Route path="/employee/*" element={<EmployeeDashboard />} />
          {/* Catch-all */}
          <Route path="*" element={<NotFound />} />
        </Routes>
      </BrowserRouter>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;

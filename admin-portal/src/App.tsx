import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Route, Routes } from "react-router-dom";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import { ThemeProvider } from "./hooks/use-theme";

import Index from "./pages/Index.tsx";
import Login from "./pages/Login.tsx";
import HospitalLogin from "./pages/HospitalLogin.tsx";
import PatientInquiry from "./pages/PatientInquiry.tsx";
import HospitalDashboard from "./pages/HospitalDashboard.tsx";
import NotFound from "./pages/NotFound.tsx";

import { ProtectedRoute } from "./components/ProtectedRoute.tsx";

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <ThemeProvider>
      <TooltipProvider>
        <Toaster />
        <Sonner />
        <BrowserRouter>
          <Routes>
            <Route path="/" element={
              <ProtectedRoute role="SUPER_ADMIN">
                <Index />
              </ProtectedRoute>
            } />
            <Route path="/login" element={<Login onLogin={() => window.location.href = "/"} />} />
            <Route path="/admin-login" element={<Login onLogin={() => window.location.href = "/"} />} />
            <Route path="/hospital/login" element={<HospitalLogin />} />
            <Route path="/hospital/dashboard" element={
              <ProtectedRoute role="HOSPITAL_ADMIN">
                <HospitalDashboard />
              </ProtectedRoute>
            } />
            <Route path="/submit-inquiry" element={<PatientInquiry />} />
            {/* Catch-all */}
            <Route path="*" element={<NotFound />} />
          </Routes>
        </BrowserRouter>
      </TooltipProvider>
    </ThemeProvider>
  </QueryClientProvider>
);

export default App;

import { useState } from "react";
import Login from "./Login";
import AppSidebar from "@/components/AppSidebar";
import TopBar from "@/components/TopBar";
import DashboardPage from "./DashboardPage";
import InquiriesPage from "./InquiriesPage";
import ApprovalsPage from "./ApprovalsPage";
import AuditLogsPage from "./AuditLogsPage";
import PlaceholderPage from "./PlaceholderPage";

const pageLabels: Record<string, string> = {
  users: "Users",
  hospitals: "Hospitals",
  doctors: "Doctors",
  analytics: "Analytics",
  voip: "VoIP Control",
  notifications: "Notifications",
  security: "Security Settings",
};

const Index = () => {
  const [loggedIn, setLoggedIn] = useState(!!localStorage.getItem("token"));
  const [activePage, setActivePage] = useState("dashboard");

  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    setLoggedIn(false);
  };

  if (!loggedIn) {
    return <Login onLogin={() => setLoggedIn(true)} />;
  }

  const renderPage = () => {
    switch (activePage) {
      case "dashboard": return <DashboardPage />;
      case "inquiries": return <InquiriesPage />;
      case "approvals": return <ApprovalsPage />;
      case "audit": return <AuditLogsPage />;
      default: return <PlaceholderPage title={pageLabels[activePage] || activePage} />;
    }
  };

  return (
    <div className="min-h-screen">
      <AppSidebar active={activePage} onNavigate={setActivePage} onLogout={() => setLoggedIn(false)} />
      <main className="ml-72 p-6 pt-4">
        <TopBar />
        {renderPage()}
      </main>
    </div>
  );
};

export default Index;

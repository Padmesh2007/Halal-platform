import { motion } from "framer-motion";
import {
  LayoutDashboard, MessageCircle, Clock, Users, Building2,
  Stethoscope, BarChart3, Phone, Bell, FileText, ShieldCheck, LogOut,
} from "lucide-react";

const navItems = [
  { id: "dashboard", label: "Dashboard", icon: LayoutDashboard },
  { id: "inquiries", label: "All Inquiries", icon: MessageCircle },
  { id: "approvals", label: "Pending Approvals", icon: Clock },
  { id: "users", label: "Users", icon: Users },
  { id: "hospitals", label: "Hospitals", icon: Building2 },
  { id: "doctors", label: "Doctors", icon: Stethoscope },
  { id: "analytics", label: "Analytics", icon: BarChart3 },
  { id: "voip", label: "VoIP Control", icon: Phone },
  { id: "notifications", label: "Notifications", icon: Bell },
  { id: "audit", label: "Audit Logs", icon: FileText },
  { id: "security", label: "Security Settings", icon: ShieldCheck },
];

interface AppSidebarProps {
  active: string;
  onNavigate: (id: string) => void;
  onLogout: () => void;
}

const AppSidebar = ({ active, onNavigate, onLogout }: AppSidebarProps) => {
  return (
    <aside className="fixed left-4 top-4 bottom-4 w-64 glass-strong rounded-2xl z-40 flex flex-col overflow-hidden">
      {/* Logo */}
      <div className="p-6 pb-4 border-b border-border/30">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-primary/20 flex items-center justify-center">
            <ShieldCheck className="w-5 h-5 text-primary" />
          </div>
          <div>
            <h2 className="font-bold text-foreground text-sm">Halal Medical</h2>
            <p className="text-xs text-muted-foreground">Super Admin</p>
          </div>
        </div>
      </div>

      {/* Navigation */}
      <nav className="flex-1 overflow-y-auto p-3 space-y-1">
        {navItems.map((item) => {
          const isActive = active === item.id;
          return (
            <motion.button
              key={item.id}
              onClick={() => onNavigate(item.id)}
              whileHover={{ x: 4 }}
              whileTap={{ scale: 0.98 }}
              className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm transition-all relative ${
                isActive
                  ? "bg-primary/15 text-primary font-medium active-glow-bar"
                  : "text-muted-foreground hover:text-foreground hover:bg-muted/30"
              }`}
            >
              <item.icon className="w-4 h-4 flex-shrink-0" />
              {item.label}
            </motion.button>
          );
        })}
      </nav>

      {/* Logout */}
      <div className="p-3 border-t border-border/30">
        <motion.button
          onClick={onLogout}
          whileHover={{ x: 4 }}
          className="w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm text-destructive hover:bg-destructive/10 transition-all"
        >
          <LogOut className="w-4 h-4" />
          Logout
        </motion.button>
      </div>
    </aside>
  );
};

export default AppSidebar;

import { useEffect, useState } from "react";
import { MessageCircle, Clock, Building2, Users } from "lucide-react";
import { LineChart, Line, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from "recharts";
import StatCard from "@/components/StatCard";
import { motion } from "framer-motion";
import { apiRequest } from "@/lib/api";

const typeColors: Record<string, string> = {
  inquiry: "bg-accent/20 text-accent",
  approval: "bg-secondary/20 text-secondary",
  doctor: "bg-primary/20 text-primary",
  alert: "bg-destructive/20 text-destructive",
  hospital: "bg-yellow-500/20 text-yellow-400",
};

const DashboardPage = () => {
  const [stats, setStats] = useState({ inquiries: 0, pending: 0, hospitals: 0, users: 0 });
  const [recentActivity, setRecentActivity] = useState<any[]>([]);
  const [lineData, setLineData] = useState<any[]>([]);
  const [barData, setBarData] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const token = localStorage.getItem("token");

        // Fetch inquiries
        const inquiries = await apiRequest("/admin/inquiries", "GET", null, token);
        const changeRequests = await apiRequest("/admin/change-requests", "GET", null, token);

        // Calculate stats from real data
        const totalInquiries = inquiries.length;
        const pendingApprovals = changeRequests.filter((r: any) => r.status === "pending").length;
        const assignedHospitals = new Set(inquiries.filter((i: any) => i.hospitalId).map((i: any) => i.hospitalId._id || i.hospitalId)).size;
        const totalUsers = totalInquiries; // patients who submitted inquiries

        setStats({
          inquiries: totalInquiries,
          pending: pendingApprovals,
          hospitals: assignedHospitals,
          users: totalUsers,
        });

        // Build recent activity from real inquiries
        const activity = inquiries.slice(0, 5).map((inq: any) => ({
          action: `Inquiry from ${inq.patientName} — ${inq.condition || "General"}`,
          time: new Date(inq.createdAt).toLocaleDateString("en-US", { month: "short", day: "numeric", hour: "2-digit", minute: "2-digit" }),
          type: inq.status === "assigned" ? "approval" : inq.status === "new" ? "inquiry" : "hospital",
        }));
        setRecentActivity(activity);

        // Build chart data from real inquiries grouped by day
        const dayNames = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];
        const dayCounts: Record<string, { inquiries: number; approvals: number }> = {};
        dayNames.forEach(d => dayCounts[d] = { inquiries: 0, approvals: 0 });

        inquiries.forEach((inq: any) => {
          const day = dayNames[new Date(inq.createdAt).getDay()];
          dayCounts[day].inquiries++;
          if (inq.status === "assigned" || inq.status === "completed") {
            dayCounts[day].approvals++;
          }
        });

        setLineData(dayNames.filter(d => d !== "Sun").concat("Sun").map(d => ({
          day: d,
          inquiries: dayCounts[d].inquiries,
          approvals: dayCounts[d].approvals,
        })));

        // Build bar chart data from change requests
        const monthNames = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
        const monthCounts: Record<string, { approved: number; rejected: number }> = {};
        monthNames.forEach(m => monthCounts[m] = { approved: 0, rejected: 0 });

        changeRequests.forEach((req: any) => {
          const month = monthNames[new Date(req.createdAt).getMonth()];
          if (req.status === "approved") monthCounts[month].approved++;
          else if (req.status === "rejected") monthCounts[month].rejected++;
        });

        // Only show months that have data, or last 6 months
        const now = new Date();
        const last6 = Array.from({ length: 6 }, (_, i) => {
          const d = new Date(now.getFullYear(), now.getMonth() - 5 + i);
          return monthNames[d.getMonth()];
        });
        setBarData(last6.map(m => ({ month: m, approved: monthCounts[m].approved, rejected: monthCounts[m].rejected })));

      } catch (err) {
        console.error("Dashboard data load error:", err);
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, []);

  if (loading) {
    return (
      <div className="h-64 flex items-center justify-center">
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary"></div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-foreground">Dashboard</h1>
        <p className="text-muted-foreground text-sm mt-1">Central command overview</p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <StatCard title="Total Inquiries" value={stats.inquiries} icon={MessageCircle} color="accent" delay={0} />
        <StatCard title="Pending Approvals" value={stats.pending} icon={Clock} color="primary" delay={100} />
        <StatCard title="Hospitals Involved" value={stats.hospitals} icon={Building2} color="secondary" delay={200} />
        <StatCard title="Total Patients" value={stats.users} icon={Users} color="destructive" delay={300} />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3 }} className="glass rounded-xl p-5">
          <h3 className="font-semibold text-foreground mb-4">Daily Activity Flow</h3>
          <ResponsiveContainer width="100%" height={250}>
            <LineChart data={lineData}>
              <CartesianGrid strokeDasharray="3 3" stroke="hsl(230 15% 18%)" />
              <XAxis dataKey="day" stroke="hsl(215 20% 55%)" fontSize={12} />
              <YAxis stroke="hsl(215 20% 55%)" fontSize={12} />
              <Tooltip contentStyle={{ background: "hsl(230 20% 12%)", border: "1px solid hsl(230 15% 22%)", borderRadius: 8, color: "hsl(210 40% 96%)" }} />
              <Line type="monotone" dataKey="inquiries" stroke="hsl(199 89% 48%)" strokeWidth={2} dot={false} />
              <Line type="monotone" dataKey="approvals" stroke="hsl(142 71% 45%)" strokeWidth={2} dot={false} />
            </LineChart>
          </ResponsiveContainer>
        </motion.div>

        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.4 }} className="glass rounded-xl p-5">
          <h3 className="font-semibold text-foreground mb-4">Approval vs Rejection</h3>
          <ResponsiveContainer width="100%" height={250}>
            <BarChart data={barData}>
              <CartesianGrid strokeDasharray="3 3" stroke="hsl(230 15% 18%)" />
              <XAxis dataKey="month" stroke="hsl(215 20% 55%)" fontSize={12} />
              <YAxis stroke="hsl(215 20% 55%)" fontSize={12} />
              <Tooltip contentStyle={{ background: "hsl(230 20% 12%)", border: "1px solid hsl(230 15% 22%)", borderRadius: 8, color: "hsl(210 40% 96%)" }} />
              <Bar dataKey="approved" fill="hsl(142 71% 45%)" radius={[4, 4, 0, 0]} />
              <Bar dataKey="rejected" fill="hsl(0 84% 60%)" radius={[4, 4, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </motion.div>
      </div>

      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.5 }} className="glass rounded-xl p-5">
        <h3 className="font-semibold text-foreground mb-4">Recent Activity</h3>
        {recentActivity.length === 0 ? (
          <p className="text-muted-foreground text-sm py-4 text-center">No activity yet. Inquiries will appear here as they come in.</p>
        ) : (
          <div className="space-y-3">
            {recentActivity.map((item, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.5 + i * 0.08 }}
                className="flex items-center justify-between py-2 border-b border-border/20 last:border-0"
              >
                <div className="flex items-center gap-3">
                  <span className={`px-2 py-0.5 rounded-full text-[10px] font-semibold uppercase ${typeColors[item.type]}`}>
                    {item.type}
                  </span>
                  <span className="text-sm text-foreground">{item.action}</span>
                </div>
                <span className="text-xs text-muted-foreground whitespace-nowrap">{item.time}</span>
              </motion.div>
            ))}
          </div>
        )}
      </motion.div>
    </div>
  );
};

export default DashboardPage;

import { useEffect, useState } from "react";
import GlassTable from "@/components/GlassTable";
import { apiRequest } from "@/lib/api";
import { toast } from "sonner";
import { format } from "date-fns";

const columns = [
  { key: "hospital", label: "Hospital" },
  { key: "field", label: "Field" },
  { key: "oldValue", label: "Old Value" },
  { key: "newValue", label: "New Value" },
  {
    key: "status",
    label: "Status",
    render: (value: string) => (
      <span className={`px-2 py-0.5 rounded-full text-[10px] font-semibold uppercase ${value === "pending" ? "bg-yellow-500/20 text-yellow-400" :
          value === "approved" ? "bg-secondary/20 text-secondary" :
            "bg-destructive/20 text-destructive"
        }`}>
        {value}
      </span>
    )
  },
  {
    key: "createdAt",
    label: "Submitted",
    render: (value: string) => value ? format(new Date(value), "MMM dd, yyyy") : "—"
  },
];

const ApprovalsPage = () => {
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadData = async () => {
      try {
        const token = localStorage.getItem("token");
        const res = await apiRequest("/admin/change-requests", "GET", null, token);
        setData(res);
      } catch (error) {
        toast.error("Failed to load change requests");
      } finally {
        setLoading(false);
      }
    };
    loadData();
  }, []);

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-foreground">Pending Approvals</h1>
        <p className="text-muted-foreground text-sm mt-1">Review and manage hospital change requests</p>
      </div>
      {loading ? (
        <div className="h-64 flex items-center justify-center">
          <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary"></div>
        </div>
      ) : data.length === 0 ? (
        <div className="glass rounded-xl p-16 flex flex-col items-center justify-center text-center">
          <p className="text-muted-foreground">No change requests yet.</p>
        </div>
      ) : (
        <GlassTable title="Approval Requests" columns={columns} data={data} />
      )}
    </div>
  );
};

export default ApprovalsPage;

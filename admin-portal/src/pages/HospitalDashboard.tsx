import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import {
    Building2,
    MessageSquare,
    LogOut,
    User,
    Mail,
    Phone,
    FileText,
    Calendar,
    CheckCircle2,
    Clock,
    AlertCircle,
    X,
    Eye,
} from "lucide-react";
import { getMyInquiries } from "@/services/hospitalAPI";
import { toast } from "sonner";
import { format } from "date-fns";
import { useNavigate } from "react-router-dom";

interface Inquiry {
    _id: string;
    patientName: string;
    email?: string;
    patientEmail?: string;
    phone?: string;
    patientPhone?: string;
    condition?: string;
    treatmentInterest?: string;
    message: string;
    status: string;
    createdAt: string;
}

const statusConfig: Record<string, { color: string; icon: any; label: string }> = {
    new: { color: "bg-blue-100 text-blue-700 border-blue-200", icon: AlertCircle, label: "New" },
    assigned: { color: "bg-amber-100 text-amber-700 border-amber-200", icon: Clock, label: "Assigned" },
    completed: { color: "bg-emerald-100 text-emerald-700 border-emerald-200", icon: CheckCircle2, label: "Completed" },
    rejected: { color: "bg-red-100 text-red-700 border-red-200", icon: X, label: "Rejected" },
};

const HospitalDashboard = () => {
    const [inquiries, setInquiries] = useState<Inquiry[]>([]);
    const [loading, setLoading] = useState(true);
    const [selectedInquiry, setSelectedInquiry] = useState<Inquiry | null>(null);
    const navigate = useNavigate();

    const userStr = localStorage.getItem("user");
    const user = userStr ? JSON.parse(userStr) : {};

    useEffect(() => {
        const loadData = async () => {
            try {
                const data = await getMyInquiries();
                setInquiries(data);
            } catch (error) {
                toast.error("Failed to load inquiries");
            } finally {
                setLoading(false);
            }
        };
        loadData();
    }, []);

    const handleLogout = () => {
        localStorage.removeItem("token");
        localStorage.removeItem("user");
        localStorage.removeItem("hospitalId");
        navigate("/hospital/login");
    };

    const getPatientName = (inq: Inquiry) => inq.patientName || "Unknown";
    const getPatientEmail = (inq: Inquiry) => inq.email || inq.patientEmail || "—";
    const getPatientPhone = (inq: Inquiry) => inq.phone || inq.patientPhone || "—";
    const getCondition = (inq: Inquiry) => inq.condition || inq.treatmentInterest || "—";

    return (
        <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-50">
            {/* Header */}
            <header className="bg-white/80 backdrop-blur-xl border-b border-slate-200 sticky top-0 z-30">
                <div className="max-w-6xl mx-auto px-6 py-4 flex items-center justify-between">
                    <div className="flex items-center gap-3">
                        <div className="w-10 h-10 rounded-xl bg-indigo-500 flex items-center justify-center">
                            <Building2 className="w-5 h-5 text-white" />
                        </div>
                        <div>
                            <h1 className="font-bold text-slate-800 text-sm">Hospital Portal</h1>
                            <p className="text-xs text-slate-500">{user.hospitalName || "Dashboard"}</p>
                        </div>
                    </div>
                    <button
                        onClick={handleLogout}
                        className="flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-medium text-red-600 bg-red-50 hover:bg-red-100 border border-red-200 transition-colors"
                    >
                        <LogOut className="w-4 h-4" /> Logout
                    </button>
                </div>
            </header>

            {/* Content */}
            <main className="max-w-6xl mx-auto px-6 py-8">
                {/* Stats */}
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-8">
                    <div className="bg-white rounded-2xl border border-slate-200 p-5">
                        <div className="flex items-center gap-3">
                            <div className="w-10 h-10 rounded-xl bg-blue-50 flex items-center justify-center">
                                <MessageSquare className="w-5 h-5 text-blue-500" />
                            </div>
                            <div>
                                <p className="text-2xl font-bold text-slate-800">{inquiries.length}</p>
                                <p className="text-xs text-slate-500">Total Inquiries</p>
                            </div>
                        </div>
                    </div>
                    <div className="bg-white rounded-2xl border border-slate-200 p-5">
                        <div className="flex items-center gap-3">
                            <div className="w-10 h-10 rounded-xl bg-amber-50 flex items-center justify-center">
                                <Clock className="w-5 h-5 text-amber-500" />
                            </div>
                            <div>
                                <p className="text-2xl font-bold text-slate-800">
                                    {inquiries.filter((i) => i.status === "assigned").length}
                                </p>
                                <p className="text-xs text-slate-500">Pending Review</p>
                            </div>
                        </div>
                    </div>
                    <div className="bg-white rounded-2xl border border-slate-200 p-5">
                        <div className="flex items-center gap-3">
                            <div className="w-10 h-10 rounded-xl bg-emerald-50 flex items-center justify-center">
                                <CheckCircle2 className="w-5 h-5 text-emerald-500" />
                            </div>
                            <div>
                                <p className="text-2xl font-bold text-slate-800">
                                    {inquiries.filter((i) => i.status === "completed").length}
                                </p>
                                <p className="text-xs text-slate-500">Completed</p>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Inquiries list */}
                <div className="space-y-4">
                    <h2 className="text-xl font-bold text-slate-800">Assigned Inquiries</h2>

                    {loading ? (
                        <div className="h-40 flex items-center justify-center">
                            <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-indigo-500" />
                        </div>
                    ) : inquiries.length === 0 ? (
                        <div className="bg-white rounded-2xl border border-slate-200 p-16 text-center">
                            <MessageSquare className="w-12 h-12 text-slate-300 mx-auto mb-3" />
                            <h3 className="font-semibold text-slate-700 mb-1">No Inquiries Yet</h3>
                            <p className="text-sm text-slate-500">
                                Patient inquiries assigned to your hospital will appear here.
                            </p>
                        </div>
                    ) : (
                        <div className="grid gap-3">
                            {inquiries.map((inq, i) => {
                                const sc = statusConfig[inq.status] || statusConfig.assigned;
                                const StatusIcon = sc.icon;
                                return (
                                    <motion.div
                                        key={inq._id}
                                        initial={{ opacity: 0, y: 10 }}
                                        animate={{ opacity: 1, y: 0 }}
                                        transition={{ delay: i * 0.04 }}
                                        className="bg-white rounded-2xl border border-slate-200 p-5 hover:shadow-md transition-all"
                                    >
                                        <div className="flex items-start justify-between gap-4">
                                            <div className="flex items-start gap-4 flex-1 min-w-0">
                                                <div className="w-11 h-11 rounded-xl bg-indigo-50 flex items-center justify-center shrink-0">
                                                    <User className="w-5 h-5 text-indigo-500" />
                                                </div>
                                                <div className="min-w-0 flex-1">
                                                    <div className="flex items-center gap-2 mb-1">
                                                        <h3 className="font-semibold text-slate-800">{getPatientName(inq)}</h3>
                                                        <span className={`inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[10px] font-semibold border ${sc.color}`}>
                                                            <StatusIcon className="w-3 h-3" />
                                                            {sc.label}
                                                        </span>
                                                    </div>
                                                    <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-slate-500">
                                                        <span className="flex items-center gap-1">
                                                            <Mail className="w-3 h-3" /> {getPatientEmail(inq)}
                                                        </span>
                                                        <span className="flex items-center gap-1">
                                                            <Phone className="w-3 h-3" /> {getPatientPhone(inq)}
                                                        </span>
                                                        <span className="flex items-center gap-1">
                                                            <FileText className="w-3 h-3" /> {getCondition(inq)}
                                                        </span>
                                                        <span className="flex items-center gap-1">
                                                            <Calendar className="w-3 h-3" /> {format(new Date(inq.createdAt), "MMM dd, yyyy")}
                                                        </span>
                                                    </div>
                                                </div>
                                            </div>
                                            <motion.button
                                                whileHover={{ scale: 1.05 }}
                                                whileTap={{ scale: 0.95 }}
                                                onClick={() => setSelectedInquiry(inq)}
                                                className="flex items-center gap-1.5 px-3 py-2 rounded-xl text-xs font-medium text-slate-600 bg-slate-50 border border-slate-200 hover:bg-indigo-50 hover:text-indigo-600 hover:border-indigo-200 transition-all"
                                            >
                                                <Eye className="w-3.5 h-3.5" /> View
                                            </motion.button>
                                        </div>
                                    </motion.div>
                                );
                            })}
                        </div>
                    )}
                </div>
            </main>

            {/* View Detail Modal */}
            {selectedInquiry && (
                <div
                    className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/40 backdrop-blur-sm"
                    onClick={() => setSelectedInquiry(null)}
                >
                    <motion.div
                        initial={{ opacity: 0, scale: 0.95, y: 20 }}
                        animate={{ opacity: 1, scale: 1, y: 0 }}
                        onClick={(e) => e.stopPropagation()}
                        className="bg-white rounded-2xl shadow-2xl w-full max-w-lg border border-slate-200 overflow-hidden"
                    >
                        <div className="px-6 py-4 border-b border-slate-100 flex items-center justify-between">
                            <div>
                                <h2 className="text-lg font-bold text-slate-800">Patient Details</h2>
                                <p className="text-xs text-slate-500">
                                    Received {format(new Date(selectedInquiry.createdAt), "MMMM dd, yyyy · h:mm a")}
                                </p>
                            </div>
                            <button
                                onClick={() => setSelectedInquiry(null)}
                                className="w-8 h-8 rounded-lg flex items-center justify-center text-slate-400 hover:bg-slate-100 hover:text-slate-600 transition-colors"
                            >
                                <X className="w-4 h-4" />
                            </button>
                        </div>

                        <div className="px-6 py-5 space-y-4">
                            <div className="grid grid-cols-2 gap-4">
                                <div className="space-y-1">
                                    <label className="flex items-center gap-1.5 text-[10px] font-semibold text-slate-400 uppercase tracking-wider">
                                        <User className="w-3 h-3" /> Patient Name
                                    </label>
                                    <p className="text-sm font-medium text-slate-700">{getPatientName(selectedInquiry)}</p>
                                </div>
                                <div className="space-y-1">
                                    <label className="flex items-center gap-1.5 text-[10px] font-semibold text-slate-400 uppercase tracking-wider">
                                        <Mail className="w-3 h-3" /> Email
                                    </label>
                                    <p className="text-sm font-medium text-slate-700">{getPatientEmail(selectedInquiry)}</p>
                                </div>
                                <div className="space-y-1">
                                    <label className="flex items-center gap-1.5 text-[10px] font-semibold text-slate-400 uppercase tracking-wider">
                                        <Phone className="w-3 h-3" /> Phone
                                    </label>
                                    <p className="text-sm font-medium text-slate-700">{getPatientPhone(selectedInquiry)}</p>
                                </div>
                                <div className="space-y-1">
                                    <label className="flex items-center gap-1.5 text-[10px] font-semibold text-slate-400 uppercase tracking-wider">
                                        <FileText className="w-3 h-3" /> Condition
                                    </label>
                                    <p className="text-sm font-medium text-slate-700">{getCondition(selectedInquiry)}</p>
                                </div>
                            </div>

                            <div className="space-y-1.5">
                                <label className="flex items-center gap-1.5 text-xs font-semibold text-slate-500 uppercase tracking-wide">
                                    <MessageSquare className="w-3.5 h-3.5" /> Message
                                </label>
                                <div className="bg-slate-50 rounded-xl p-4 text-sm text-slate-700 border border-slate-100 leading-relaxed">
                                    {selectedInquiry.message || "No message provided."}
                                </div>
                            </div>
                        </div>

                        <div className="px-6 py-4 border-t border-slate-100 flex justify-end">
                            <button
                                onClick={() => setSelectedInquiry(null)}
                                className="px-4 py-2 rounded-xl text-sm font-medium text-slate-600 bg-slate-100 hover:bg-slate-200 transition-colors"
                            >
                                Close
                            </button>
                        </div>
                    </motion.div>
                </div>
            )}
        </div>
    );
};

export default HospitalDashboard;

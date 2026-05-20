import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { getInquiries, getHospitals, assignHospital } from "@/services/adminAPI";
import { toast } from "sonner";
import { format } from "date-fns";
import {
  Eye,
  Building2,
  X,
  User,
  Mail,
  Phone,
  FileText,
  MessageSquare,
  Calendar,
  CheckCircle2,
  Clock,
  AlertCircle,
  Send,
} from "lucide-react";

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
  hospitalId?: { _id: string; name: string } | null;
  createdAt: string;
}

interface Hospital {
  _id: string;
  name: string;
  email?: string;
  address?: string;
  city?: string;
  country?: string;
}

const statusConfig: Record<string, { color: string; icon: any; label: string }> = {
  new: { color: "bg-blue-100 text-blue-700 border-blue-200", icon: AlertCircle, label: "New" },
  assigned: { color: "bg-amber-100 text-amber-700 border-amber-200", icon: Clock, label: "Assigned" },
  completed: { color: "bg-emerald-100 text-emerald-700 border-emerald-200", icon: CheckCircle2, label: "Completed" },
  rejected: { color: "bg-red-100 text-red-700 border-red-200", icon: X, label: "Rejected" },
};

const InquiriesPage = () => {
  const [inquiries, setInquiries] = useState<Inquiry[]>([]);
  const [hospitals, setHospitals] = useState<Hospital[]>([]);
  const [loading, setLoading] = useState(true);
  const [selectedInquiry, setSelectedInquiry] = useState<Inquiry | null>(null);
  const [showAssignModal, setShowAssignModal] = useState(false);
  const [assignTarget, setAssignTarget] = useState<Inquiry | null>(null);
  const [selectedHospitalId, setSelectedHospitalId] = useState("");
  const [assigning, setAssigning] = useState(false);
  const [filter, setFilter] = useState("all");

  const loadData = async () => {
    try {
      const [inqData, hospData] = await Promise.all([getInquiries(), getHospitals()]);
      setInquiries(inqData);
      setHospitals(hospData);
    } catch (error) {
      toast.error("Failed to load data");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadData();
  }, []);

  const handleAssign = async () => {
    if (!assignTarget || !selectedHospitalId) return;
    setAssigning(true);
    try {
      await assignHospital(assignTarget._id, selectedHospitalId);
      toast.success(`Inquiry assigned to hospital successfully`);
      setShowAssignModal(false);
      setAssignTarget(null);
      setSelectedHospitalId("");
      loadData();
    } catch (error) {
      toast.error("Failed to assign hospital");
    } finally {
      setAssigning(false);
    }
  };

  const getPatientName = (inq: Inquiry) => inq.patientName || "Unknown";
  const getPatientEmail = (inq: Inquiry) => inq.email || inq.patientEmail || "—";
  const getPatientPhone = (inq: Inquiry) => inq.phone || inq.patientPhone || "—";
  const getCondition = (inq: Inquiry) => inq.condition || inq.treatmentInterest || "—";

  const filtered = filter === "all" ? inquiries : inquiries.filter((i) => i.status === filter);

  if (loading) {
    return (
      <div className="h-64 flex items-center justify-center">
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-indigo-500" />
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-slate-800">Patient Inquiries</h1>
          <p className="text-slate-500 text-sm mt-1">
            {inquiries.length} total inquiries · {inquiries.filter((i) => i.status === "new").length} unassigned
          </p>
        </div>
      </div>

      {/* Filter tabs */}
      <div className="flex gap-2">
        {["all", "new", "assigned", "completed"].map((f) => (
          <button
            key={f}
            onClick={() => setFilter(f)}
            className={`px-4 py-2 rounded-xl text-sm font-medium transition-all ${filter === f
              ? "bg-indigo-500 text-white shadow-md shadow-indigo-200"
              : "bg-white text-slate-600 border border-slate-200 hover:border-indigo-300 hover:text-indigo-600"
              }`}
          >
            {f.charAt(0).toUpperCase() + f.slice(1)}
            {f !== "all" && (
              <span className="ml-1.5 text-xs opacity-70">
                ({inquiries.filter((i) => (f === "all" ? true : i.status === f)).length})
              </span>
            )}
          </button>
        ))}
      </div>

      {/* Inquiry cards */}
      {filtered.length === 0 ? (
        <div className="bg-white rounded-2xl border border-slate-200 p-16 text-center">
          <FileText className="w-12 h-12 text-slate-300 mx-auto mb-3" />
          <p className="text-slate-500">No inquiries found</p>
        </div>
      ) : (
        <div className="grid gap-4">
          {filtered.map((inq, i) => {
            const sc = statusConfig[inq.status] || statusConfig.new;
            const StatusIcon = sc.icon;
            return (
              <motion.div
                key={inq._id}
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.04 }}
                className="bg-white rounded-2xl border border-slate-200 p-5 hover:shadow-lg hover:shadow-slate-100 transition-all group"
              >
                <div className="flex items-start justify-between gap-4">
                  {/* Left — Patient info */}
                  <div className="flex items-start gap-4 flex-1 min-w-0">
                    <div className="w-11 h-11 rounded-xl bg-indigo-50 flex items-center justify-center shrink-0">
                      <User className="w-5 h-5 text-indigo-500" />
                    </div>
                    <div className="min-w-0 flex-1">
                      <div className="flex items-center gap-2 mb-1">
                        <h3 className="font-semibold text-slate-800 truncate">{getPatientName(inq)}</h3>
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
                          <Calendar className="w-3 h-3" /> {format(new Date(inq.createdAt), "MMM dd, yyyy · h:mm a")}
                        </span>
                      </div>
                      {inq.hospitalId && typeof inq.hospitalId === "object" && (
                        <div className="flex items-center gap-1.5 mt-2 text-xs text-emerald-600 font-medium">
                          <Building2 className="w-3 h-3" /> Assigned to: {inq.hospitalId.name}
                        </div>
                      )}
                    </div>
                  </div>

                  {/* Right — Actions */}
                  <div className="flex items-center gap-2 shrink-0">
                    <motion.button
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                      onClick={() => setSelectedInquiry(inq)}
                      className="flex items-center gap-1.5 px-3 py-2 rounded-xl text-xs font-medium text-slate-600 bg-slate-50 border border-slate-200 hover:bg-indigo-50 hover:text-indigo-600 hover:border-indigo-200 transition-all"
                    >
                      <Eye className="w-3.5 h-3.5" /> View
                    </motion.button>
                    {inq.status === "new" && (
                      <motion.button
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                        onClick={() => {
                          setAssignTarget(inq);
                          setShowAssignModal(true);
                        }}
                        className="flex items-center gap-1.5 px-3 py-2 rounded-xl text-xs font-medium text-white bg-indigo-500 hover:bg-indigo-600 shadow-sm shadow-indigo-200 transition-all"
                      >
                        <Send className="w-3.5 h-3.5" /> Assign
                      </motion.button>
                    )}
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>
      )}

      {/* View Detail Modal */}
      <AnimatePresence>
        {selectedInquiry && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/40 backdrop-blur-sm"
            onClick={() => setSelectedInquiry(null)}
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 20 }}
              onClick={(e) => e.stopPropagation()}
              className="bg-white rounded-2xl shadow-2xl w-full max-w-lg border border-slate-200 overflow-hidden"
            >
              {/* Modal header */}
              <div className="px-6 py-4 border-b border-slate-100 flex items-center justify-between">
                <div>
                  <h2 className="text-lg font-bold text-slate-800">Inquiry Details</h2>
                  <p className="text-xs text-slate-500">
                    Submitted {format(new Date(selectedInquiry.createdAt), "MMMM dd, yyyy · h:mm a")}
                  </p>
                </div>
                <button
                  onClick={() => setSelectedInquiry(null)}
                  className="w-8 h-8 rounded-lg flex items-center justify-center text-slate-400 hover:bg-slate-100 hover:text-slate-600 transition-colors"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              {/* Modal body */}
              <div className="px-6 py-5 space-y-4">
                {/* Status */}
                {(() => {
                  const sc = statusConfig[selectedInquiry.status] || statusConfig.new;
                  const StatusIcon = sc.icon;
                  return (
                    <span className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold border ${sc.color}`}>
                      <StatusIcon className="w-3.5 h-3.5" />
                      {sc.label}
                    </span>
                  );
                })()}

                {/* Info grid */}
                <div className="grid grid-cols-2 gap-4">
                  <InfoField icon={User} label="Patient Name" value={getPatientName(selectedInquiry)} />
                  <InfoField icon={Mail} label="Email" value={getPatientEmail(selectedInquiry)} />
                  <InfoField icon={Phone} label="Phone" value={getPatientPhone(selectedInquiry)} />
                  <InfoField icon={FileText} label="Condition" value={getCondition(selectedInquiry)} />
                </div>

                {/* Message */}
                <div className="space-y-1.5">
                  <label className="flex items-center gap-1.5 text-xs font-semibold text-slate-500 uppercase tracking-wide">
                    <MessageSquare className="w-3.5 h-3.5" /> Message
                  </label>
                  <div className="bg-slate-50 rounded-xl p-4 text-sm text-slate-700 border border-slate-100 leading-relaxed">
                    {selectedInquiry.message || "No message provided."}
                  </div>
                </div>

                {/* Assigned hospital */}
                {selectedInquiry.hospitalId && typeof selectedInquiry.hospitalId === "object" && (
                  <div className="flex items-center gap-2 px-4 py-3 bg-emerald-50 rounded-xl border border-emerald-100">
                    <Building2 className="w-4 h-4 text-emerald-600" />
                    <span className="text-sm font-medium text-emerald-700">
                      Assigned to: {selectedInquiry.hospitalId.name}
                    </span>
                  </div>
                )}
              </div>

              {/* Modal footer */}
              <div className="px-6 py-4 border-t border-slate-100 flex justify-end gap-2">
                <button
                  onClick={() => setSelectedInquiry(null)}
                  className="px-4 py-2 rounded-xl text-sm font-medium text-slate-600 bg-slate-100 hover:bg-slate-200 transition-colors"
                >
                  Close
                </button>
                {selectedInquiry.status === "new" && (
                  <button
                    onClick={() => {
                      setAssignTarget(selectedInquiry);
                      setSelectedInquiry(null);
                      setShowAssignModal(true);
                    }}
                    className="px-4 py-2 rounded-xl text-sm font-medium text-white bg-indigo-500 hover:bg-indigo-600 transition-colors shadow-sm"
                  >
                    Assign to Hospital
                  </button>
                )}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Assign Hospital Modal */}
      <AnimatePresence>
        {showAssignModal && assignTarget && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/40 backdrop-blur-sm"
            onClick={() => {
              setShowAssignModal(false);
              setAssignTarget(null);
            }}
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 20 }}
              onClick={(e) => e.stopPropagation()}
              className="bg-white rounded-2xl shadow-2xl w-full max-w-md border border-slate-200 overflow-hidden"
            >
              <div className="px-6 py-4 border-b border-slate-100 flex items-center justify-between">
                <div>
                  <h2 className="text-lg font-bold text-slate-800">Assign to Hospital</h2>
                  <p className="text-xs text-slate-500">
                    Patient: {getPatientName(assignTarget)}
                  </p>
                </div>
                <button
                  onClick={() => {
                    setShowAssignModal(false);
                    setAssignTarget(null);
                  }}
                  className="w-8 h-8 rounded-lg flex items-center justify-center text-slate-400 hover:bg-slate-100 hover:text-slate-600 transition-colors"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              <div className="px-6 py-5 space-y-4">
                <div className="space-y-1.5">
                  <label className="text-xs font-semibold text-slate-500 uppercase tracking-wide">
                    Select Hospital
                  </label>
                  {hospitals.length === 0 ? (
                    <div className="bg-amber-50 border border-amber-200 rounded-xl p-4 text-sm text-amber-700">
                      No hospitals registered yet. Add hospitals first.
                    </div>
                  ) : (
                    <div className="space-y-2 max-h-60 overflow-y-auto">
                      {hospitals.map((h) => (
                        <button
                          key={h._id}
                          onClick={() => setSelectedHospitalId(h._id)}
                          className={`w-full text-left px-4 py-3 rounded-xl border transition-all ${selectedHospitalId === h._id
                            ? "border-indigo-400 bg-indigo-50 ring-2 ring-indigo-100"
                            : "border-slate-200 bg-white hover:border-indigo-200 hover:bg-slate-50"
                            }`}
                        >
                          <div className="flex items-center gap-3">
                            <div className={`w-9 h-9 rounded-lg flex items-center justify-center ${selectedHospitalId === h._id ? "bg-indigo-500" : "bg-slate-100"
                              }`}>
                              <Building2 className={`w-4 h-4 ${selectedHospitalId === h._id ? "text-white" : "text-slate-500"
                                }`} />
                            </div>
                            <div>
                              <p className="text-sm font-semibold text-slate-800">{h.name}</p>
                              {(h.city || h.country || h.address) && (
                                <p className="text-xs text-slate-500">
                                  {[h.address, h.city, h.country].filter(Boolean).join(", ")}
                                </p>
                              )}
                            </div>
                          </div>
                        </button>
                      ))}
                    </div>
                  )}
                </div>
              </div>

              <div className="px-6 py-4 border-t border-slate-100 flex justify-end gap-2">
                <button
                  onClick={() => {
                    setShowAssignModal(false);
                    setAssignTarget(null);
                    setSelectedHospitalId("");
                  }}
                  className="px-4 py-2 rounded-xl text-sm font-medium text-slate-600 bg-slate-100 hover:bg-slate-200 transition-colors"
                >
                  Cancel
                </button>
                <button
                  onClick={handleAssign}
                  disabled={!selectedHospitalId || assigning}
                  className="px-4 py-2 rounded-xl text-sm font-medium text-white bg-indigo-500 hover:bg-indigo-600 disabled:opacity-50 disabled:cursor-not-allowed transition-colors shadow-sm flex items-center gap-2"
                >
                  {assigning ? (
                    <>
                      <div className="w-3.5 h-3.5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                      Assigning...
                    </>
                  ) : (
                    <>
                      <Send className="w-3.5 h-3.5" />
                      Assign Hospital
                    </>
                  )}
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

// Helper component for detail fields
const InfoField = ({ icon: Icon, label, value }: { icon: any; label: string; value: string }) => (
  <div className="space-y-1">
    <label className="flex items-center gap-1.5 text-[10px] font-semibold text-slate-400 uppercase tracking-wider">
      <Icon className="w-3 h-3" /> {label}
    </label>
    <p className="text-sm font-medium text-slate-700">{value}</p>
  </div>
);

export default InquiriesPage;

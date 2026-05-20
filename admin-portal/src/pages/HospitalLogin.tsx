import { useState } from "react";
import { motion } from "framer-motion";
import { Building2, Phone, Lock, ArrowRight, Hospital, MapPin, Globe } from "lucide-react";
import { hospitalLogin, hospitalRegister } from "@/services/hospitalAuth";
import { toast } from "sonner";
import { useNavigate } from "react-router-dom";

const HospitalLogin = () => {
    const [isRegister, setIsRegister] = useState(false);
    const [mobile, setMobile] = useState("");
    const [password, setPassword] = useState("");
    const [hospitalName, setHospitalName] = useState("");
    const [city, setCity] = useState("");
    const [country, setCountry] = useState("");
    const [loading, setLoading] = useState(false);
    const navigate = useNavigate();

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        if (!mobile || !password) return;
        if (isRegister && !hospitalName) {
            toast.error("Hospital name is required");
            return;
        }

        setLoading(true);
        try {
            if (isRegister) {
                await hospitalRegister(mobile, password, hospitalName, city, country);
                toast.success("Hospital registered! Redirecting...");
            } else {
                await hospitalLogin(mobile, password);
                toast.success("Login successful!");
            }
            navigate("/hospital/dashboard");
        } catch (error: any) {
            const message = error?.message || "Something went wrong.";
            toast.error(message);
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-100">
            <motion.div
                initial={{ opacity: 0, scale: 0.95, y: 20 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                transition={{ duration: 0.5 }}
                className="w-full max-w-md mx-4"
            >
                <div className="bg-white/80 backdrop-blur-xl rounded-2xl shadow-xl border border-slate-200 p-8">
                    {/* Header */}
                    <div className="flex flex-col items-center mb-6">
                        <div className="w-14 h-14 rounded-2xl bg-indigo-500 flex items-center justify-center mb-3">
                            <Building2 className="w-7 h-7 text-white" />
                        </div>
                        <h1 className="text-2xl font-bold text-slate-800">Hospital Portal</h1>
                        <p className="text-slate-500 text-sm mt-1">Data Contributor Access</p>
                    </div>

                    {/* Toggle tabs */}
                    <div className="flex bg-slate-100 rounded-xl p-1 mb-6">
                        <button
                            type="button"
                            onClick={() => setIsRegister(false)}
                            className={`flex-1 py-2 rounded-lg text-sm font-medium transition-all ${!isRegister ? "bg-white text-slate-800 shadow-sm" : "text-slate-500 hover:text-slate-700"
                                }`}
                        >
                            Sign In
                        </button>
                        <button
                            type="button"
                            onClick={() => setIsRegister(true)}
                            className={`flex-1 py-2 rounded-lg text-sm font-medium transition-all ${isRegister ? "bg-white text-slate-800 shadow-sm" : "text-slate-500 hover:text-slate-700"
                                }`}
                        >
                            Register Hospital
                        </button>
                    </div>

                    <form onSubmit={handleSubmit} className="space-y-4">
                        {/* Register-only fields */}
                        {isRegister && (
                            <motion.div
                                initial={{ opacity: 0, height: 0 }}
                                animate={{ opacity: 1, height: "auto" }}
                                className="space-y-4"
                            >
                                <div className="space-y-1.5">
                                    <label className="text-xs font-semibold text-slate-500 uppercase tracking-wide">Hospital Name *</label>
                                    <div className="relative">
                                        <Hospital className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
                                        <input
                                            type="text"
                                            value={hospitalName}
                                            onChange={(e) => setHospitalName(e.target.value)}
                                            className="w-full h-11 pl-10 pr-4 rounded-xl bg-slate-50 border border-slate-200 text-slate-800 focus:outline-none focus:border-indigo-400 focus:ring-2 focus:ring-indigo-100 transition-all text-sm"
                                            placeholder="e.g. Al-Noor Hospital"
                                        />
                                    </div>
                                </div>
                                <div className="grid grid-cols-2 gap-3">
                                    <div className="space-y-1.5">
                                        <label className="text-xs font-semibold text-slate-500 uppercase tracking-wide">City</label>
                                        <div className="relative">
                                            <MapPin className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
                                            <input
                                                type="text"
                                                value={city}
                                                onChange={(e) => setCity(e.target.value)}
                                                className="w-full h-11 pl-10 pr-4 rounded-xl bg-slate-50 border border-slate-200 text-slate-800 focus:outline-none focus:border-indigo-400 focus:ring-2 focus:ring-indigo-100 transition-all text-sm"
                                                placeholder="Riyadh"
                                            />
                                        </div>
                                    </div>
                                    <div className="space-y-1.5">
                                        <label className="text-xs font-semibold text-slate-500 uppercase tracking-wide">Country</label>
                                        <div className="relative">
                                            <Globe className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
                                            <input
                                                type="text"
                                                value={country}
                                                onChange={(e) => setCountry(e.target.value)}
                                                className="w-full h-11 pl-10 pr-4 rounded-xl bg-slate-50 border border-slate-200 text-slate-800 focus:outline-none focus:border-indigo-400 focus:ring-2 focus:ring-indigo-100 transition-all text-sm"
                                                placeholder="Saudi Arabia"
                                            />
                                        </div>
                                    </div>
                                </div>
                            </motion.div>
                        )}

                        {/* Common fields */}
                        <div className="space-y-1.5">
                            <label className="text-xs font-semibold text-slate-500 uppercase tracking-wide">Mobile Number *</label>
                            <div className="relative">
                                <Phone className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
                                <input
                                    type="tel"
                                    value={mobile}
                                    onChange={(e) => setMobile(e.target.value)}
                                    className="w-full h-11 pl-10 pr-4 rounded-xl bg-slate-50 border border-slate-200 text-slate-800 focus:outline-none focus:border-indigo-400 focus:ring-2 focus:ring-indigo-100 transition-all text-sm"
                                    placeholder="9876543210"
                                    required
                                />
                            </div>
                        </div>

                        <div className="space-y-1.5">
                            <label className="text-xs font-semibold text-slate-500 uppercase tracking-wide">Password *</label>
                            <div className="relative">
                                <Lock className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
                                <input
                                    type="password"
                                    value={password}
                                    onChange={(e) => setPassword(e.target.value)}
                                    className="w-full h-11 pl-10 pr-4 rounded-xl bg-slate-50 border border-slate-200 text-slate-800 focus:outline-none focus:border-indigo-400 focus:ring-2 focus:ring-indigo-100 transition-all text-sm"
                                    placeholder="••••••••••"
                                    required
                                />
                            </div>
                        </div>

                        <motion.button
                            type="submit"
                            disabled={loading}
                            whileHover={{ scale: 1.01 }}
                            whileTap={{ scale: 0.99 }}
                            className="w-full h-11 rounded-xl bg-indigo-500 font-semibold text-white flex items-center justify-center gap-2 hover:bg-indigo-600 transition-all disabled:opacity-60 shadow-sm shadow-indigo-200"
                        >
                            {loading ? (
                                <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                            ) : (
                                <>
                                    {isRegister ? "Register Hospital" : "Access Portal"}
                                    <ArrowRight className="w-4 h-4" />
                                </>
                            )}
                        </motion.button>
                    </form>

                    <div className="mt-5 pt-4 border-t border-slate-200 text-center">
                        <button
                            onClick={() => navigate("/admin-login")}
                            className="text-xs text-slate-500 hover:text-indigo-600 transition-colors"
                        >
                            Are you a Super Admin? Login here
                        </button>
                    </div>
                </div>
            </motion.div>
        </div>
    );
};

export default HospitalLogin;

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Shield,
  Mail,
  Lock,
  Eye,
  EyeOff,
  ArrowRight,
  CheckCircle2,
  AlertTriangle,
  Loader2,
  UserPlus,
  LogIn,
} from "lucide-react";
import { adminLogin, adminRegister } from "@/services/adminAuth";
import { toast } from "sonner";

interface LoginProps {
  onLogin: () => void;
}

const Login = ({ onLogin }: LoginProps) => {
  const [mode, setMode] = useState<"login" | "register">("login");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [rememberDevice, setRememberDevice] = useState(false);
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const [shake, setShake] = useState(false);
  const [errors, setErrors] = useState<{ email?: string; password?: string; confirmPassword?: string }>({});

  const validate = () => {
    const newErrors: { email?: string; password?: string; confirmPassword?: string } = {};
    if (!email) newErrors.email = "Email address is required.";
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email))
      newErrors.email = "Enter a valid email address.";
    if (!password) newErrors.password = "Password is required.";
    else if (mode === "register" && password.length < 6)
      newErrors.password = "Password must be at least 6 characters.";
    if (mode === "register" && password !== confirmPassword)
      newErrors.confirmPassword = "Passwords do not match.";
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const triggerShake = () => {
    setShake(true);
    setTimeout(() => setShake(false), 600);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) {
      triggerShake();
      return;
    }

    setLoading(true);
    try {
      if (mode === "login") {
        await adminLogin(email, password);
        toast.success("Access granted. Welcome to HalalMedi Control.");
      } else {
        await adminRegister(email, password);
        toast.success("Account created successfully. Welcome aboard!");
      }
      setSuccess(true);
      setTimeout(() => onLogin(), 1200);
    } catch (error: any) {
      triggerShake();
      const message =
        error.response?.data?.message || (mode === "login"
          ? "Authentication failed. Verify your credentials."
          : "Registration failed. Please try again.");
      toast.error(message);
    } finally {
      setLoading(false);
    }
  };

  const switchMode = () => {
    setMode(mode === "login" ? "register" : "login");
    setErrors({});
    setConfirmPassword("");
  };

  return (
    <div className="min-h-screen flex items-center justify-center relative overflow-hidden bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-50">

      {/* Floating blur orbs */}
      <div className="absolute top-[-80px] left-[-80px] w-[420px] h-[420px] rounded-full bg-indigo-200/40 blur-[100px] pointer-events-none" />
      <div className="absolute bottom-[-60px] right-[-60px] w-[380px] h-[380px] rounded-full bg-blue-200/40 blur-[100px] pointer-events-none" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[300px] rounded-full bg-violet-100/30 blur-[120px] pointer-events-none" />

      {/* Subtle grid */}
      <div
        className="absolute inset-0 pointer-events-none opacity-[0.025]"
        style={{
          backgroundImage:
            "linear-gradient(#6366f1 1px,transparent 1px),linear-gradient(90deg,#6366f1 1px,transparent 1px)",
          backgroundSize: "48px 48px",
        }}
      />

      {/* Card */}
      <motion.div
        initial={{ opacity: 0, y: 32, scale: 0.96 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
        className="relative z-10 w-full max-w-[440px] mx-4"
      >
        <motion.div
          animate={shake ? { x: [0, -10, 10, -8, 8, -4, 4, 0] } : {}}
          transition={{ duration: 0.55 }}
          className="rounded-[24px] bg-white/80 backdrop-blur-[32px] border border-slate-200/70 shadow-[0_24px_64px_rgba(99,102,241,0.12),0_0_0_1px_rgba(255,255,255,0.9)_inset] p-8"
        >
          {/* Header */}
          <motion.div
            className="flex flex-col items-center mb-8"
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.15, duration: 0.5 }}
          >
            {/* Shield badge */}
            <div className="relative mb-5">
              <div className="absolute inset-0 rounded-2xl bg-indigo-500/20 blur-[18px]" />
              <div className="relative w-[68px] h-[68px] rounded-2xl bg-gradient-to-br from-indigo-500 to-violet-600 flex items-center justify-center shadow-[0_8px_24px_rgba(99,102,241,0.4)]">
                <Shield className="w-8 h-8 text-white" strokeWidth={1.8} />
              </div>
            </div>

            <div className="text-center space-y-1">
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-indigo-50 border border-indigo-100 text-indigo-600 text-[11px] font-semibold tracking-wider uppercase mb-2">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
                Secure Access Portal
              </span>
              <h1 className="text-[22px] font-bold text-slate-800 tracking-tight">
                HalalMedi Control
              </h1>
              <p className="text-sm text-slate-500 font-medium">
                {mode === "login"
                  ? "Super Admin · Central Control Layer"
                  : "Create Super Admin Account"}
              </p>
            </div>
          </motion.div>

          {/* Mode toggle tabs */}
          <div className="flex rounded-[12px] bg-slate-100/80 p-1 mb-6">
            <button
              type="button"
              onClick={() => switchMode()}
              className={`flex-1 flex items-center justify-center gap-1.5 py-2 rounded-[10px] text-xs font-semibold transition-all duration-200 ${mode === "login"
                  ? "bg-white text-slate-800 shadow-sm"
                  : "text-slate-500 hover:text-slate-700"
                }`}
            >
              <LogIn className="w-3.5 h-3.5" /> Sign In
            </button>
            <button
              type="button"
              onClick={() => switchMode()}
              className={`flex-1 flex items-center justify-center gap-1.5 py-2 rounded-[10px] text-xs font-semibold transition-all duration-200 ${mode === "register"
                  ? "bg-white text-slate-800 shadow-sm"
                  : "text-slate-500 hover:text-slate-700"
                }`}
            >
              <UserPlus className="w-3.5 h-3.5" /> Create Account
            </button>
          </div>

          {/* Divider */}
          <div className="h-px bg-gradient-to-r from-transparent via-slate-200 to-transparent mb-6" />

          {/* Form */}
          <motion.form
            onSubmit={handleSubmit}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.25 }}
            className="space-y-5"
            noValidate
          >
            {/* Email */}
            <div className="space-y-1.5">
              <label className="text-xs font-semibold text-slate-600 tracking-wide uppercase">
                Email Address
              </label>
              <div className="relative group">
                <Mail className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400 group-focus-within:text-indigo-500 transition-colors" />
                <input
                  id="admin-email"
                  type="email"
                  value={email}
                  onChange={(e) => {
                    setEmail(e.target.value);
                    if (errors.email) setErrors((p) => ({ ...p, email: undefined }));
                  }}
                  className={`w-full h-[46px] pl-10 pr-4 rounded-[12px] bg-slate-50 border text-sm text-slate-800 placeholder:text-slate-400 outline-none transition-all duration-200
                    ${errors.email
                      ? "border-red-300 focus:border-red-400 focus:ring-2 focus:ring-red-100"
                      : "border-slate-200 focus:border-indigo-400 focus:ring-2 focus:ring-indigo-100/60"
                    }`}
                  placeholder="admin@halalmedical.com"
                  autoComplete="email"
                />
              </div>
              <AnimatePresence>
                {errors.email && (
                  <motion.p
                    initial={{ opacity: 0, y: -4 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -4 }}
                    className="flex items-center gap-1 text-xs text-red-500 font-medium mt-1"
                  >
                    <AlertTriangle className="w-3 h-3" /> {errors.email}
                  </motion.p>
                )}
              </AnimatePresence>
            </div>

            {/* Password */}
            <div className="space-y-1.5">
              <div className="flex items-center justify-between">
                <label className="text-xs font-semibold text-slate-600 tracking-wide uppercase">
                  Password
                </label>
                {mode === "login" && (
                  <button
                    type="button"
                    className="text-xs text-indigo-500 hover:text-indigo-700 font-medium transition-colors"
                  >
                    Forgot Password?
                  </button>
                )}
              </div>
              <div className="relative group">
                <Lock className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400 group-focus-within:text-indigo-500 transition-colors" />
                <input
                  id="admin-password"
                  type={showPassword ? "text" : "password"}
                  value={password}
                  onChange={(e) => {
                    setPassword(e.target.value);
                    if (errors.password) setErrors((p) => ({ ...p, password: undefined }));
                  }}
                  className={`w-full h-[46px] pl-10 pr-11 rounded-[12px] bg-slate-50 border text-sm text-slate-800 placeholder:text-slate-400 outline-none transition-all duration-200
                    ${errors.password
                      ? "border-red-300 focus:border-red-400 focus:ring-2 focus:ring-red-100"
                      : "border-slate-200 focus:border-indigo-400 focus:ring-2 focus:ring-indigo-100/60"
                    }`}
                  placeholder="••••••••••••"
                  autoComplete={mode === "login" ? "current-password" : "new-password"}
                />
                <button
                  type="button"
                  onClick={() => setShowPassword((v) => !v)}
                  className="absolute right-3.5 top-1/2 -translate-y-1/2 text-slate-400 hover:text-indigo-500 transition-colors"
                  tabIndex={-1}
                >
                  {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                </button>
              </div>
              <AnimatePresence>
                {errors.password && (
                  <motion.p
                    initial={{ opacity: 0, y: -4 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -4 }}
                    className="flex items-center gap-1 text-xs text-red-500 font-medium mt-1"
                  >
                    <AlertTriangle className="w-3 h-3" /> {errors.password}
                  </motion.p>
                )}
              </AnimatePresence>
            </div>

            {/* Confirm Password (register only) */}
            <AnimatePresence>
              {mode === "register" && (
                <motion.div
                  initial={{ opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: "auto" }}
                  exit={{ opacity: 0, height: 0 }}
                  className="space-y-1.5 overflow-hidden"
                >
                  <label className="text-xs font-semibold text-slate-600 tracking-wide uppercase">
                    Confirm Password
                  </label>
                  <div className="relative group">
                    <Lock className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400 group-focus-within:text-indigo-500 transition-colors" />
                    <input
                      id="admin-confirm-password"
                      type={showPassword ? "text" : "password"}
                      value={confirmPassword}
                      onChange={(e) => {
                        setConfirmPassword(e.target.value);
                        if (errors.confirmPassword) setErrors((p) => ({ ...p, confirmPassword: undefined }));
                      }}
                      className={`w-full h-[46px] pl-10 pr-4 rounded-[12px] bg-slate-50 border text-sm text-slate-800 placeholder:text-slate-400 outline-none transition-all duration-200
                        ${errors.confirmPassword
                          ? "border-red-300 focus:border-red-400 focus:ring-2 focus:ring-red-100"
                          : "border-slate-200 focus:border-indigo-400 focus:ring-2 focus:ring-indigo-100/60"
                        }`}
                      placeholder="Re-enter your password"
                      autoComplete="new-password"
                    />
                  </div>
                  <AnimatePresence>
                    {errors.confirmPassword && (
                      <motion.p
                        initial={{ opacity: 0, y: -4 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -4 }}
                        className="flex items-center gap-1 text-xs text-red-500 font-medium mt-1"
                      >
                        <AlertTriangle className="w-3 h-3" /> {errors.confirmPassword}
                      </motion.p>
                    )}
                  </AnimatePresence>
                </motion.div>
              )}
            </AnimatePresence>

            {/* Remember device (login only) */}
            {mode === "login" && (
              <label className="flex items-center gap-2.5 cursor-pointer group select-none">
                <div
                  className={`w-4 h-4 rounded-[4px] border flex items-center justify-center transition-all duration-150
                    ${rememberDevice
                      ? "bg-indigo-500 border-indigo-500"
                      : "bg-white border-slate-300 group-hover:border-indigo-400"
                    }`}
                  onClick={() => setRememberDevice((v) => !v)}
                >
                  {rememberDevice && <CheckCircle2 className="w-3 h-3 text-white" />}
                </div>
                <span className="text-xs text-slate-500 font-medium group-hover:text-slate-700 transition-colors">
                  Remember this device
                </span>
              </label>
            )}

            {/* CTA Button */}
            <motion.button
              type="submit"
              disabled={loading || success}
              whileHover={!loading && !success ? { scale: 1.015, y: -2 } : {}}
              whileTap={!loading && !success ? { scale: 0.985 } : {}}
              className={`relative w-full h-[48px] rounded-[14px] font-semibold text-[15px] text-white flex items-center justify-center gap-2.5 shadow-[0_4px_20px_rgba(99,102,241,0.4)] transition-all duration-300 overflow-hidden
                ${success
                  ? "bg-gradient-to-r from-emerald-500 to-green-500 shadow-[0_4px_20px_rgba(16,185,129,0.4)]"
                  : "bg-gradient-to-r from-indigo-500 to-violet-600 hover:from-indigo-600 hover:to-violet-700"
                } disabled:opacity-70`}
            >
              {/* Shine sweep */}
              <div
                className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent pointer-events-none"
                style={{ animation: "shimmer-sweep 3s infinite" }}
              />
              <AnimatePresence mode="wait">
                {loading ? (
                  <motion.span
                    key="loading"
                    initial={{ opacity: 0, scale: 0.8 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.8 }}
                    className="flex items-center gap-2"
                  >
                    <Loader2 className="w-4 h-4 animate-spin" />
                    {mode === "login" ? "Authenticating..." : "Creating Account..."}
                  </motion.span>
                ) : success ? (
                  <motion.span
                    key="success"
                    initial={{ opacity: 0, scale: 0.8 }}
                    animate={{ opacity: 1, scale: 1 }}
                    className="flex items-center gap-2"
                  >
                    <CheckCircle2 className="w-4 h-4" />
                    {mode === "login" ? "Access Granted" : "Account Created"}
                  </motion.span>
                ) : (
                  <motion.span
                    key="default"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    className="flex items-center gap-2"
                  >
                    {mode === "login" ? "Login to Dashboard" : "Create Account"}
                    <ArrowRight className="w-4 h-4" />
                  </motion.span>
                )}
              </AnimatePresence>
            </motion.button>
          </motion.form>

          {/* Security footer */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.5 }}
            className="mt-7 pt-5 border-t border-slate-100"
          >
            <div className="flex items-start gap-2.5 rounded-[12px] bg-slate-50/80 border border-slate-100 px-4 py-3">
              <Shield className="w-3.5 h-3.5 text-indigo-400 mt-[1px] shrink-0" />
              <div className="space-y-0.5">
                <p className="text-[11px] font-semibold text-slate-600 tracking-wide uppercase">
                  Restricted Access
                </p>
                <p className="text-[11px] text-slate-400 leading-relaxed">
                  Authorized personnel only · Activity monitored &amp; logged · Secure encrypted session
                </p>
              </div>
            </div>
          </motion.div>
        </motion.div>

        {/* Below-card label */}
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.6 }}
          className="text-center mt-4 text-[11px] text-slate-400 font-medium tracking-wide"
        >
          HalalMedi · Healthcare Coordination Platform · v2.0
        </motion.p>
      </motion.div>
    </div>
  );
};

export default Login;

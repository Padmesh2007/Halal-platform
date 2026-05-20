import { useState } from "react";
import { motion } from "framer-motion";
import { Shield, Send, User, Mail, Phone, FileText } from "lucide-react";
import FloatingParticles from "@/components/FloatingParticles";
import { apiRequest } from "@/lib/api";
import { toast } from "sonner";

const PatientInquiry = () => {
    const [formData, setFormData] = useState({
        patientName: "",
        email: "",
        phone: "",
        condition: "",
        message: ""
    });
    const [loading, setLoading] = useState(false);

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setLoading(true);
        try {
            await apiRequest("/public/submit-inquiry", "POST", formData);
            toast.success("Your inquiry has been submitted successfully!");
            setFormData({
                patientName: "",
                email: "",
                phone: "",
                condition: "",
                message: ""
            });
        } catch (error) {
            toast.error("Failed to submit inquiry. Please try again.");
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="min-h-screen flex items-center justify-center relative overflow-hidden py-12">
            <FloatingParticles />

            <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-primary/10 rounded-full blur-[120px]" />
            <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-accent/10 rounded-full blur-[120px]" />

            <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                className="relative z-10 w-full max-w-2xl mx-4"
            >
                <div className="glass-strong rounded-2xl p-8 glow-primary border border-border/50">
                    <div className="flex flex-col items-center mb-10 text-center">
                        <div className="w-16 h-16 rounded-2xl bg-primary/20 flex items-center justify-center mb-4 glow-primary">
                            <Shield className="w-8 h-8 text-primary" />
                        </div>
                        <h1 className="text-3xl font-bold text-foreground">Medical Inquiry</h1>
                        <p className="text-muted-foreground mt-2">Connect with the top healthcare facilities in the region</p>
                    </div>

                    <form onSubmit={handleSubmit} className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <div className="space-y-2">
                            <label className="text-sm font-medium text-muted-foreground flex items-center gap-2">
                                <User className="w-4 h-4" /> Full Name
                            </label>
                            <input
                                required
                                value={formData.patientName}
                                onChange={(e) => setFormData({ ...formData, patientName: e.target.value })}
                                className="w-full h-11 px-4 rounded-lg bg-muted/50 border border-border focus:outline-none neon-input transition-all"
                                placeholder="John Doe"
                            />
                        </div>

                        <div className="space-y-2">
                            <label className="text-sm font-medium text-muted-foreground flex items-center gap-2">
                                <Mail className="w-4 h-4" /> Email Address
                            </label>
                            <input
                                required
                                type="email"
                                value={formData.email}
                                onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                                className="w-full h-11 px-4 rounded-lg bg-muted/50 border border-border focus:outline-none neon-input transition-all"
                                placeholder="john@example.com"
                            />
                        </div>

                        <div className="space-y-2">
                            <label className="text-sm font-medium text-muted-foreground flex items-center gap-2">
                                <Phone className="w-4 h-4" /> Phone Number
                            </label>
                            <input
                                required
                                value={formData.phone}
                                onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                                className="w-full h-11 px-4 rounded-lg bg-muted/50 border border-border focus:outline-none neon-input transition-all"
                                placeholder="+966 --- --- ----"
                            />
                        </div>

                        <div className="space-y-2">
                            <label className="text-sm font-medium text-muted-foreground flex items-center gap-2">
                                <FileText className="w-4 h-4" /> Medical Condition
                            </label>
                            <input
                                required
                                value={formData.condition}
                                onChange={(e) => setFormData({ ...formData, condition: e.target.value })}
                                className="w-full h-11 px-4 rounded-lg bg-muted/50 border border-border focus:outline-none neon-input transition-all"
                                placeholder="e.g. Cardiology"
                            />
                        </div>

                        <div className="space-y-2 md:col-span-2">
                            <label className="text-sm font-medium text-muted-foreground">Detailed Message</label>
                            <textarea
                                required
                                rows={4}
                                value={formData.message}
                                onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                                className="w-full p-4 rounded-lg bg-muted/50 border border-border focus:outline-none neon-input transition-all resize-none"
                                placeholder="Please describe your requirements..."
                            />
                        </div>

                        <motion.button
                            type="submit"
                            disabled={loading}
                            whileHover={{ scale: 1.01 }}
                            whileTap={{ scale: 0.99 }}
                            className="md:col-span-2 h-12 rounded-lg bg-primary font-bold text-primary-foreground flex items-center justify-center gap-2 glow-primary transition-all disabled:opacity-60"
                        >
                            {loading ? "Submitting..." : (
                                <>
                                    Submit Inquiry <Send className="w-4 h-4" />
                                </>
                            )}
                        </motion.button>
                    </form>
                </div>
            </motion.div>
        </div>
    );
};

export default PatientInquiry;

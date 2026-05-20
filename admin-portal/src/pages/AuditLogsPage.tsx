import { motion } from "framer-motion";
import { FileText } from "lucide-react";

const AuditLogsPage = () => (
  <div className="space-y-6">
    <div>
      <h1 className="text-2xl font-bold text-foreground">Audit Logs</h1>
      <p className="text-muted-foreground text-sm mt-1">Complete trail of all admin actions</p>
    </div>
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="glass rounded-xl p-16 flex flex-col items-center justify-center text-center"
    >
      <FileText className="w-16 h-16 text-muted-foreground mb-4" />
      <h2 className="text-xl font-semibold text-foreground mb-2">Audit Trail</h2>
      <p className="text-muted-foreground max-w-md">
        Audit logs will appear here as admin actions are performed. All login, approval, and assignment activities are tracked.
      </p>
    </motion.div>
  </div>
);

export default AuditLogsPage;

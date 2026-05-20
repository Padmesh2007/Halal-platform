import { motion } from "framer-motion";
import { Construction } from "lucide-react";

const PlaceholderPage = ({ title }: { title: string }) => (
  <div className="space-y-6">
    <div>
      <h1 className="text-2xl font-bold text-foreground">{title}</h1>
      <p className="text-muted-foreground text-sm mt-1">This section is under development</p>
    </div>
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="glass rounded-xl p-16 flex flex-col items-center justify-center text-center"
    >
      <Construction className="w-16 h-16 text-muted-foreground mb-4" />
      <h2 className="text-xl font-semibold text-foreground mb-2">Coming Soon</h2>
      <p className="text-muted-foreground max-w-md">
        The {title} module is being built with full governance and audit tracking capabilities.
      </p>
    </motion.div>
  </div>
);

export default PlaceholderPage;

import { motion } from "framer-motion";
import { LucideIcon } from "lucide-react";
import { useEffect, useState } from "react";

interface StatCardProps {
  title: string;
  value: number;
  icon: LucideIcon;
  color: "primary" | "secondary" | "accent" | "destructive";
  delay?: number;
}

const colorMap = {
  primary: { bg: "bg-primary/15", text: "text-primary", glow: "glow-primary" },
  secondary: { bg: "bg-secondary/15", text: "text-secondary", glow: "glow-secondary" },
  accent: { bg: "bg-accent/15", text: "text-accent", glow: "glow-accent" },
  destructive: { bg: "bg-destructive/15", text: "text-destructive", glow: "" },
};

const StatCard = ({ title, value, icon: Icon, color, delay = 0 }: StatCardProps) => {
  const [count, setCount] = useState(0);
  const c = colorMap[color];

  useEffect(() => {
    const duration = 1500;
    const steps = 40;
    const increment = value / steps;
    let current = 0;
    const timer = setTimeout(() => {
      const interval = setInterval(() => {
        current += increment;
        if (current >= value) {
          setCount(value);
          clearInterval(interval);
        } else {
          setCount(Math.floor(current));
        }
      }, duration / steps);
      return () => clearInterval(interval);
    }, delay);
    return () => clearTimeout(timer);
  }, [value, delay]);

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: delay / 1000, duration: 0.5 }}
      whileHover={{ y: -4, scale: 1.02 }}
      className="glass rounded-xl p-5 cursor-default"
    >
      <div className="flex items-start justify-between mb-4">
        <div className={`w-11 h-11 rounded-xl ${c.bg} flex items-center justify-center ${c.glow}`}>
          <Icon className={`w-5 h-5 ${c.text}`} />
        </div>
      </div>
      <div className="text-3xl font-bold text-foreground font-mono">{count.toLocaleString()}</div>
      <div className="text-sm text-muted-foreground mt-1">{title}</div>
    </motion.div>
  );
};

export default StatCard;

import { motion } from "framer-motion";

interface Column {
  key: string;
  label: string;
  render?: (value: any, row: any) => React.ReactNode;
}

interface GlassTableProps {
  columns: Column[];
  data: any[];
  title: string;
}

const StatusBadge = ({ status }: { status: string }) => {
  const styles: Record<string, string> = {
    pending: "bg-yellow-500/15 text-yellow-400 border-yellow-500/30",
    approved: "bg-secondary/15 text-secondary border-secondary/30",
    rejected: "bg-destructive/15 text-destructive border-destructive/30",
    active: "bg-secondary/15 text-secondary border-secondary/30",
    suspended: "bg-destructive/15 text-destructive border-destructive/30",
    new: "bg-accent/15 text-accent border-accent/30",
  };
  return (
    <span className={`px-2.5 py-1 rounded-full text-xs font-medium border ${styles[status.toLowerCase()] || styles.new}`}>
      {status}
    </span>
  );
};

const GlassTable = ({ columns, data, title }: GlassTableProps) => (
  <motion.div
    initial={{ opacity: 0, y: 20 }}
    animate={{ opacity: 1, y: 0 }}
    className="glass rounded-xl overflow-hidden"
  >
    <div className="px-5 py-4 border-b border-border/30">
      <h3 className="font-semibold text-foreground">{title}</h3>
    </div>
    <div className="overflow-x-auto">
      <table className="w-full">
        <thead>
          <tr className="border-b border-border/20">
            {columns.map((col) => (
              <th key={col.key} className="text-left px-5 py-3 text-xs font-medium text-muted-foreground uppercase tracking-wider">
                {col.label}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {data.map((row, i) => (
            <motion.tr
              key={i}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: i * 0.05 }}
              className="border-b border-border/10 hover:bg-muted/20 transition-colors"
            >
              {columns.map((col) => (
                <td key={col.key} className="px-5 py-3.5 text-sm text-foreground">
                  {col.render
                    ? col.render(row[col.key], row)
                    : col.key === "status"
                    ? <StatusBadge status={row[col.key]} />
                    : row[col.key]}
                </td>
              ))}
            </motion.tr>
          ))}
        </tbody>
      </table>
    </div>
  </motion.div>
);

export default GlassTable;
export { StatusBadge };

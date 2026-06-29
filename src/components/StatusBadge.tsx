import { ObligationStatus } from "@/lib/types";

const styles: Record<ObligationStatus, string> = {
  Overdue: "bg-red-100 text-red-800",
  "Due Soon": "bg-amber-100 text-amber-800",
  Active: "bg-green-100 text-green-800",
  Renewed: "bg-gray-100 text-gray-600",
};

export default function StatusBadge({ status }: { status: ObligationStatus }) {
  return (
    <span className={`inline-flex items-center rounded-full px-2 py-0.5 text-xs font-medium ${styles[status]}`}>
      {status}
    </span>
  );
}

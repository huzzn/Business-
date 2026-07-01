"use client";

import { Client, Employee, ObligationCategory, ObligationWithRelations } from "@/lib/types";
import { computeStatus, daysUntil } from "@/lib/status";
import StatusBadge from "./StatusBadge";
import EditObligationButton from "./EditObligationButton";
import DeleteButton from "./DeleteButton";
import RenewedToggle from "./RenewedToggle";
import { ExternalLink } from "lucide-react";

const categoryOrder: ObligationCategory[] = ["License", "Staff Cert", "Background Check", "Inspection", "Insurance", "Business Reg", "Food", "Vehicle", "Other"];

export default function ComplianceMap({ obligations, clients, employees }: {
  obligations: ObligationWithRelations[];
  clients: Client[];
  employees: Employee[];
}) {
  const grouped = categoryOrder
    .map((cat) => ({ cat, items: obligations.filter((o) => o.category === cat) }))
    .filter((g) => g.items.length > 0);

  if (obligations.length === 0) {
    return <p className="text-sm text-gray-500">No obligations tracked for this client yet.</p>;
  }

  return (
    <div className="space-y-5">
      {grouped.map(({ cat, items }) => (
        <div key={cat}>
          <h3 className="mb-2 text-sm font-semibold uppercase tracking-wide text-gray-500">{cat}</h3>
          <div className="overflow-hidden rounded-lg border bg-white">
            <table className="w-full text-left text-sm">
              <thead className="border-b bg-gray-50 text-xs font-medium uppercase text-gray-500">
                <tr>
                  <th className="px-3 py-2">Obligation</th>
                  <th className="px-3 py-2">Employee</th>
                  <th className="px-3 py-2">Expires</th>
                  <th className="px-3 py-2">Days</th>
                  <th className="px-3 py-2">Status</th>
                  <th className="px-3 py-2">Renewal</th>
                  <th className="px-3 py-2"></th>
                </tr>
              </thead>
              <tbody className="divide-y">
                {items.map((o) => {
                  const days = daysUntil(o.expiration_date);
                  const status = computeStatus(o);
                  return (
                    <tr key={o.id} className="hover:bg-gray-50">
                      <td className="px-3 py-2 font-medium">{o.obligation_name}</td>
                      <td className="px-3 py-2 text-gray-500">{o.employees?.full_name ?? "—"}</td>
                      <td className="px-3 py-2">{o.expiration_date}</td>
                      <td className={`px-3 py-2 font-mono ${days < 0 ? "font-bold text-red-600" : status === "Due Soon" ? "text-amber-600" : "text-gray-500"}`}>{days}</td>
                      <td className="px-3 py-2"><StatusBadge status={status} /></td>
                      <td className="px-3 py-2 text-gray-500">
                        <div className="max-w-xs truncate" title={o.renewal_procedure}>{o.renewal_procedure || "—"}</div>
                        {o.renewal_link && (
                          <a href={o.renewal_link} target="_blank" rel="noopener noreferrer"
                            className="inline-flex items-center gap-1 text-xs text-blue-600 hover:underline">
                            <ExternalLink size={12} /> Link
                          </a>
                        )}
                      </td>
                      <td className="px-3 py-2">
                        <div className="flex items-center gap-2">
                          <RenewedToggle id={o.id} isRenewed={o.status_override === "Renewed"} />
                          <EditObligationButton obligation={o} clients={clients} employees={employees} />
                          <DeleteButton table="obligations" id={o.id} label="obligation" />
                        </div>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>
      ))}
    </div>
  );
}

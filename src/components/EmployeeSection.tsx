"use client";

import { Employee, ObligationWithRelations } from "@/lib/types";
import { computeStatus, daysUntil } from "@/lib/status";
import StatusBadge from "./StatusBadge";
import EditEmployeeButton from "./EditEmployeeButton";
import DeleteButton from "./DeleteButton";
import { ChevronDown, ChevronRight } from "lucide-react";
import { Fragment, useState } from "react";

export default function EmployeeSection({ employees, obligations }: {
  employees: Employee[];
  obligations: ObligationWithRelations[];
}) {
  const [expanded, setExpanded] = useState<string | null>(null);

  if (employees.length === 0) {
    return <p className="text-sm text-gray-500">No employees yet.</p>;
  }

  return (
    <div className="overflow-hidden rounded-lg border bg-white">
      <table className="w-full text-left text-sm">
        <thead className="border-b bg-gray-50 text-xs font-medium uppercase text-gray-500">
          <tr>
            <th className="px-3 py-2"></th>
            <th className="px-3 py-2">Name</th>
            <th className="px-3 py-2">Role</th>
            <th className="px-3 py-2">Obligations</th>
            <th className="px-3 py-2">Next Expiration</th>
            <th className="px-3 py-2"></th>
          </tr>
        </thead>
        <tbody className="divide-y">
          {employees.map((emp) => {
            const empObs = obligations.filter((o) => o.employee_id === emp.id);
            const next = empObs.map((o) => o.expiration_date).filter(Boolean).sort()[0];
            const isOpen = expanded === emp.id;
            return (
              <Fragment key={emp.id}>
                <tr className="cursor-pointer hover:bg-gray-50" onClick={() => setExpanded(isOpen ? null : emp.id)}>
                  <td className="px-3 py-2 text-gray-400">{isOpen ? <ChevronDown size={16} /> : <ChevronRight size={16} />}</td>
                  <td className="px-3 py-2 font-medium">{emp.full_name}</td>
                  <td className="px-3 py-2 text-gray-500">{emp.role}</td>
                  <td className="px-3 py-2">{empObs.length}</td>
                  <td className="px-3 py-2 text-gray-500">{next ?? "—"}</td>
                  <td className="px-3 py-2" onClick={(e) => e.stopPropagation()}>
                    <div className="flex items-center gap-2">
                      <EditEmployeeButton employee={emp} />
                      <DeleteButton table="employees" id={emp.id} label="employee" />
                    </div>
                  </td>
                </tr>
                {isOpen && (
                  <tr>
                    <td colSpan={6} className="bg-gray-50 px-3 py-2">
                      {empObs.length === 0 ? (
                        <p className="px-3 py-1 text-sm text-gray-500">No obligations linked to this employee.</p>
                      ) : (
                        <table className="w-full text-left text-sm">
                          <tbody className="divide-y divide-gray-200">
                            {empObs.map((o) => {
                              const days = daysUntil(o.expiration_date);
                              return (
                                <tr key={o.id}>
                                  <td className="px-3 py-1.5 font-medium">{o.obligation_name}</td>
                                  <td className="px-3 py-1.5 text-gray-500">{o.category}</td>
                                  <td className="px-3 py-1.5">{o.expiration_date}</td>
                                  <td className={`px-3 py-1.5 font-mono ${days < 0 ? "font-bold text-red-600" : "text-gray-500"}`}>{days}</td>
                                  <td className="px-3 py-1.5"><StatusBadge status={computeStatus(o)} /></td>
                                </tr>
                              );
                            })}
                          </tbody>
                        </table>
                      )}
                    </td>
                  </tr>
                )}
              </Fragment>
            );
          })}
        </tbody>
      </table>
    </div>
  );
}

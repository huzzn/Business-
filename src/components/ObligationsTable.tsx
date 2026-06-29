"use client";

import { Client, Employee, ObligationCategory, ObligationStatus, ObligationWithRelations } from "@/lib/types";
import { computeStatus, daysUntil } from "@/lib/status";
import StatusBadge from "./StatusBadge";
import EditObligationButton from "./EditObligationButton";
import DeleteButton from "./DeleteButton";
import RenewedToggle from "./RenewedToggle";
import { ArrowUpDown } from "lucide-react";
import { useMemo, useState } from "react";

const statuses: ObligationStatus[] = ["Active", "Due Soon", "Overdue", "Renewed"];
const categories: ObligationCategory[] = ["License", "Staff Cert", "Background Check", "Inspection", "Insurance", "Business Reg", "Food", "Vehicle", "Other"];

type SortKey = "client" | "obligation" | "category" | "expiration" | "days" | "status";

export default function ObligationsTable({ obligations, clients, employees }: {
  obligations: ObligationWithRelations[];
  clients: Client[];
  employees: Employee[];
}) {
  const [statusFilter, setStatusFilter] = useState("");
  const [categoryFilter, setCategoryFilter] = useState("");
  const [clientFilter, setClientFilter] = useState("");
  const [minDays, setMinDays] = useState("");
  const [maxDays, setMaxDays] = useState("");
  const [sortKey, setSortKey] = useState<SortKey>("expiration");
  const [sortAsc, setSortAsc] = useState(true);

  const rows = useMemo(() => {
    let result = obligations.map((o) => ({
      o,
      status: computeStatus(o),
      days: daysUntil(o.expiration_date),
    }));

    if (statusFilter) result = result.filter((r) => r.status === statusFilter);
    if (categoryFilter) result = result.filter((r) => r.o.category === categoryFilter);
    if (clientFilter) result = result.filter((r) => r.o.client_id === clientFilter);
    if (minDays !== "") result = result.filter((r) => r.days >= parseInt(minDays));
    if (maxDays !== "") result = result.filter((r) => r.days <= parseInt(maxDays));

    result.sort((a, b) => {
      let cmp = 0;
      switch (sortKey) {
        case "client": cmp = (a.o.clients?.business_name ?? "").localeCompare(b.o.clients?.business_name ?? ""); break;
        case "obligation": cmp = a.o.obligation_name.localeCompare(b.o.obligation_name); break;
        case "category": cmp = a.o.category.localeCompare(b.o.category); break;
        case "expiration": cmp = a.o.expiration_date.localeCompare(b.o.expiration_date); break;
        case "days": cmp = a.days - b.days; break;
        case "status": cmp = a.status.localeCompare(b.status); break;
      }
      return sortAsc ? cmp : -cmp;
    });

    return result;
  }, [obligations, statusFilter, categoryFilter, clientFilter, minDays, maxDays, sortKey, sortAsc]);

  function toggleSort(key: SortKey) {
    if (sortKey === key) setSortAsc(!sortAsc);
    else { setSortKey(key); setSortAsc(true); }
  }

  function renderTh(k: SortKey, label: string) {
    return (
      <th className="cursor-pointer px-3 py-2 hover:text-gray-900" onClick={() => toggleSort(k)}>
        <span className="inline-flex items-center gap-1">{label} <ArrowUpDown size={12} className={sortKey === k ? "text-gray-900" : "text-gray-300"} /></span>
      </th>
    );
  }

  const selectClass = "rounded-md border border-gray-300 px-2 py-1.5 text-sm focus:border-blue-500 focus:outline-none";

  return (
    <div>
      <div className="mb-4 flex flex-wrap items-end gap-3">
        <div>
          <label className="block text-xs font-medium text-gray-500">Status</label>
          <select value={statusFilter} onChange={(e) => setStatusFilter(e.target.value)} className={selectClass}>
            <option value="">All</option>
            {statuses.map((s) => <option key={s} value={s}>{s}</option>)}
          </select>
        </div>
        <div>
          <label className="block text-xs font-medium text-gray-500">Category</label>
          <select value={categoryFilter} onChange={(e) => setCategoryFilter(e.target.value)} className={selectClass}>
            <option value="">All</option>
            {categories.map((c) => <option key={c} value={c}>{c}</option>)}
          </select>
        </div>
        <div>
          <label className="block text-xs font-medium text-gray-500">Client</label>
          <select value={clientFilter} onChange={(e) => setClientFilter(e.target.value)} className={selectClass}>
            <option value="">All</option>
            {clients.map((c) => <option key={c.id} value={c.id}>{c.business_name}</option>)}
          </select>
        </div>
        <div>
          <label className="block text-xs font-medium text-gray-500">Min Days</label>
          <input type="number" value={minDays} onChange={(e) => setMinDays(e.target.value)} className={`${selectClass} w-24`} />
        </div>
        <div>
          <label className="block text-xs font-medium text-gray-500">Max Days</label>
          <input type="number" value={maxDays} onChange={(e) => setMaxDays(e.target.value)} className={`${selectClass} w-24`} />
        </div>
        <div className="ml-auto text-sm text-gray-500">{rows.length} of {obligations.length}</div>
      </div>

      <div className="overflow-hidden rounded-lg border bg-white">
        <table className="w-full text-left text-sm">
          <thead className="border-b bg-gray-50 text-xs font-medium uppercase text-gray-500">
            <tr>
              {renderTh("client", "Client")}
              {renderTh("obligation", "Obligation")}
              {renderTh("category", "Category")}
              <th className="px-3 py-2">Employee</th>
              {renderTh("expiration", "Expires")}
              {renderTh("days", "Days")}
              {renderTh("status", "Status")}
              <th className="px-3 py-2"></th>
            </tr>
          </thead>
          <tbody className="divide-y">
            {rows.map(({ o, status, days }) => (
              <tr key={o.id} className="hover:bg-gray-50">
                <td className="px-3 py-2 font-medium">{o.clients?.business_name ?? "—"}</td>
                <td className="px-3 py-2">{o.obligation_name}</td>
                <td className="px-3 py-2 text-gray-500">{o.category}</td>
                <td className="px-3 py-2 text-gray-500">{o.employees?.full_name ?? "—"}</td>
                <td className="px-3 py-2">{o.expiration_date}</td>
                <td className={`px-3 py-2 font-mono ${days < 0 ? "font-bold text-red-600" : status === "Due Soon" ? "text-amber-600" : "text-gray-500"}`}>{days}</td>
                <td className="px-3 py-2"><StatusBadge status={status} /></td>
                <td className="px-3 py-2">
                  <div className="flex items-center gap-2">
                    <RenewedToggle id={o.id} isRenewed={o.status_override === "Renewed"} />
                    <EditObligationButton obligation={o} clients={clients} employees={employees} />
                    <DeleteButton table="obligations" id={o.id} label="obligation" />
                  </div>
                </td>
              </tr>
            ))}
            {rows.length === 0 && (
              <tr><td colSpan={8} className="px-4 py-8 text-center text-gray-500">No obligations match.</td></tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}

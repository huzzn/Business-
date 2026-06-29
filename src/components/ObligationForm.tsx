"use client";

import { createClient } from "@/lib/supabase/client";
import { Client, Employee, Obligation, ObligationCategory } from "@/lib/types";
import { useRouter } from "next/navigation";
import { useState } from "react";

const categories: ObligationCategory[] = ["License", "Staff Cert", "Background Check", "Inspection", "Insurance", "Business Reg", "Food", "Vehicle", "Other"];

export default function ObligationForm({ clients, employees, defaultClientId, obligation, onDone }: {
  clients: Client[];
  employees?: Employee[];
  defaultClientId?: string;
  obligation?: Obligation;
  onDone: () => void;
}) {
  const router = useRouter();
  const [loading, setLoading] = useState(false);
  const [clientId, setClientId] = useState(obligation?.client_id ?? defaultClientId ?? "");

  const availableEmployees = (employees ?? []).filter((e) => e.client_id === clientId);

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setLoading(true);
    const fd = new FormData(e.currentTarget);
    const data = {
      client_id: fd.get("client_id") as string,
      employee_id: (fd.get("employee_id") as string) || null,
      obligation_name: fd.get("obligation_name") as string,
      category: fd.get("category") as ObligationCategory,
      issuing_agency: fd.get("issuing_agency") as string,
      renewal_procedure: fd.get("renewal_procedure") as string,
      renewal_link: fd.get("renewal_link") as string,
      last_renewed: (fd.get("last_renewed") as string) || null,
      expiration_date: fd.get("expiration_date") as string,
      renewal_window_days: parseInt(fd.get("renewal_window_days") as string) || 60,
      notes: fd.get("notes") as string,
    };

    const supabase = createClient();
    if (obligation) {
      await supabase.from("obligations").update(data).eq("id", obligation.id);
    } else {
      await supabase.from("obligations").insert(data);
    }
    router.refresh();
    onDone();
    setLoading(false);
  }

  const inputClass = "mt-1 block w-full rounded-md border border-gray-300 px-3 py-1.5 text-sm focus:border-blue-500 focus:outline-none focus:ring-1 focus:ring-blue-500";
  const labelClass = "block text-sm font-medium text-gray-700";

  return (
    <form onSubmit={handleSubmit} className="max-h-[70vh] space-y-3 overflow-y-auto pr-1">
      <div>
        <label className={labelClass}>Client</label>
        <select name="client_id" required value={clientId} onChange={(e) => setClientId(e.target.value)} className={inputClass}>
          <option value="">Select client...</option>
          {clients.map((c) => <option key={c.id} value={c.id}>{c.business_name}</option>)}
        </select>
      </div>
      <div>
        <label className={labelClass}>Employee (optional)</label>
        <select name="employee_id" defaultValue={obligation?.employee_id ?? ""} className={inputClass} disabled={availableEmployees.length === 0}>
          <option value="">— None —</option>
          {availableEmployees.map((e) => <option key={e.id} value={e.id}>{e.full_name}</option>)}
        </select>
      </div>
      <div>
        <label className={labelClass}>Obligation Name</label>
        <input name="obligation_name" required defaultValue={obligation?.obligation_name ?? ""} className={inputClass} />
      </div>
      <div className="grid grid-cols-2 gap-3">
        <div>
          <label className={labelClass}>Category</label>
          <select name="category" defaultValue={obligation?.category ?? "Other"} className={inputClass}>
            {categories.map((c) => <option key={c} value={c}>{c}</option>)}
          </select>
        </div>
        <div>
          <label className={labelClass}>Expiration Date</label>
          <input name="expiration_date" type="date" required defaultValue={obligation?.expiration_date ?? ""} className={inputClass} />
        </div>
      </div>
      <div className="grid grid-cols-2 gap-3">
        <div>
          <label className={labelClass}>Last Renewed</label>
          <input name="last_renewed" type="date" defaultValue={obligation?.last_renewed ?? ""} className={inputClass} />
        </div>
        <div>
          <label className={labelClass}>Renewal Window (days)</label>
          <input name="renewal_window_days" type="number" defaultValue={obligation?.renewal_window_days ?? 60} className={inputClass} />
        </div>
      </div>
      <div>
        <label className={labelClass}>Issuing Agency</label>
        <input name="issuing_agency" defaultValue={obligation?.issuing_agency ?? ""} className={inputClass} />
      </div>
      <div>
        <label className={labelClass}>Renewal Procedure</label>
        <textarea name="renewal_procedure" rows={2} defaultValue={obligation?.renewal_procedure ?? ""} className={inputClass} />
      </div>
      <div>
        <label className={labelClass}>Renewal Link</label>
        <input name="renewal_link" defaultValue={obligation?.renewal_link ?? ""} className={inputClass} />
      </div>
      <div>
        <label className={labelClass}>Notes</label>
        <textarea name="notes" rows={2} defaultValue={obligation?.notes ?? ""} className={inputClass} />
      </div>
      <div className="flex justify-end gap-2 pt-2">
        <button type="button" onClick={onDone} className="rounded-md border px-3 py-1.5 text-sm text-gray-600 hover:bg-gray-50">Cancel</button>
        <button type="submit" disabled={loading} className="rounded-md bg-blue-600 px-4 py-1.5 text-sm font-medium text-white hover:bg-blue-700 disabled:opacity-50">
          {loading ? "Saving..." : obligation ? "Update" : "Create"}
        </button>
      </div>
    </form>
  );
}

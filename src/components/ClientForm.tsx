"use client";

import { createClient } from "@/lib/supabase/client";
import { Client, ClientPlan, ClientStatus } from "@/lib/types";
import { useRouter } from "next/navigation";
import { useState } from "react";

const statuses: ClientStatus[] = ["Lead", "Trial", "Active", "Churned"];
const plans: ClientPlan[] = ["Free Audit", "Track", "Track + Assist"];

export default function ClientForm({ client, onDone }: { client?: Client; onDone: () => void }) {
  const router = useRouter();
  const [loading, setLoading] = useState(false);

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setLoading(true);
    const fd = new FormData(e.currentTarget);
    const data = {
      business_name: fd.get("business_name") as string,
      owner_name: fd.get("owner_name") as string,
      phone: fd.get("phone") as string,
      email: fd.get("email") as string,
      town: fd.get("town") as string,
      status: fd.get("status") as ClientStatus,
      plan: fd.get("plan") as ClientPlan,
      monthly_price: parseFloat(fd.get("monthly_price") as string) || 0,
      date_onboarded: (fd.get("date_onboarded") as string) || null,
      notes: fd.get("notes") as string,
    };

    const supabase = createClient();
    if (client) {
      await supabase.from("clients").update(data).eq("id", client.id);
    } else {
      await supabase.from("clients").insert(data);
    }
    router.refresh();
    onDone();
    setLoading(false);
  }

  const inputClass = "mt-1 block w-full rounded-md border border-gray-300 px-3 py-1.5 text-sm focus:border-blue-500 focus:outline-none focus:ring-1 focus:ring-blue-500";
  const labelClass = "block text-sm font-medium text-gray-700";

  return (
    <form onSubmit={handleSubmit} className="space-y-3">
      <div>
        <label className={labelClass}>Business Name</label>
        <input name="business_name" required defaultValue={client?.business_name ?? ""} className={inputClass} />
      </div>
      <div className="grid grid-cols-2 gap-3">
        <div>
          <label className={labelClass}>Owner Name</label>
          <input name="owner_name" defaultValue={client?.owner_name ?? ""} className={inputClass} />
        </div>
        <div>
          <label className={labelClass}>Town</label>
          <input name="town" defaultValue={client?.town ?? ""} className={inputClass} />
        </div>
      </div>
      <div className="grid grid-cols-2 gap-3">
        <div>
          <label className={labelClass}>Phone</label>
          <input name="phone" defaultValue={client?.phone ?? ""} className={inputClass} />
        </div>
        <div>
          <label className={labelClass}>Email</label>
          <input name="email" type="email" defaultValue={client?.email ?? ""} className={inputClass} />
        </div>
      </div>
      <div className="grid grid-cols-3 gap-3">
        <div>
          <label className={labelClass}>Status</label>
          <select name="status" defaultValue={client?.status ?? "Lead"} className={inputClass}>
            {statuses.map((s) => <option key={s} value={s}>{s}</option>)}
          </select>
        </div>
        <div>
          <label className={labelClass}>Plan</label>
          <select name="plan" defaultValue={client?.plan ?? "Free Audit"} className={inputClass}>
            {plans.map((p) => <option key={p} value={p}>{p}</option>)}
          </select>
        </div>
        <div>
          <label className={labelClass}>Monthly Price</label>
          <input name="monthly_price" type="number" step="0.01" defaultValue={client?.monthly_price ?? 0} className={inputClass} />
        </div>
      </div>
      <div>
        <label className={labelClass}>Date Onboarded</label>
        <input name="date_onboarded" type="date" defaultValue={client?.date_onboarded ?? ""} className={inputClass} />
      </div>
      <div>
        <label className={labelClass}>Notes</label>
        <textarea name="notes" rows={2} defaultValue={client?.notes ?? ""} className={inputClass} />
      </div>
      <div className="flex justify-end gap-2 pt-2">
        <button type="button" onClick={onDone} className="rounded-md border px-3 py-1.5 text-sm text-gray-600 hover:bg-gray-50">Cancel</button>
        <button type="submit" disabled={loading} className="rounded-md bg-blue-600 px-4 py-1.5 text-sm font-medium text-white hover:bg-blue-700 disabled:opacity-50">
          {loading ? "Saving..." : client ? "Update" : "Create"}
        </button>
      </div>
    </form>
  );
}

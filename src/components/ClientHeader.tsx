"use client";

import { createClient } from "@/lib/supabase/client";
import { Client, ClientPlan, ClientStatus } from "@/lib/types";
import { useRouter } from "next/navigation";
import { useState } from "react";
import DeleteButton from "./DeleteButton";

const statuses: ClientStatus[] = ["Lead", "Trial", "Active", "Churned"];
const plans: ClientPlan[] = ["Free Audit", "Track", "Track + Assist"];

function InlineText({ value, onSave, type = "text", placeholder }: {
  value: string;
  onSave: (v: string) => void;
  type?: string;
  placeholder?: string;
}) {
  const [editing, setEditing] = useState(false);
  const [draft, setDraft] = useState(value);

  if (editing) {
    return (
      <input
        autoFocus
        type={type}
        value={draft}
        onChange={(e) => setDraft(e.target.value)}
        onBlur={() => { setEditing(false); if (draft !== value) onSave(draft); }}
        onKeyDown={(e) => { if (e.key === "Enter") (e.target as HTMLInputElement).blur(); if (e.key === "Escape") { setDraft(value); setEditing(false); } }}
        className="w-full rounded border border-blue-400 px-1.5 py-0.5 text-sm focus:outline-none"
      />
    );
  }
  return (
    <span onClick={() => { setDraft(value); setEditing(true); }}
      className="block cursor-pointer rounded px-1.5 py-0.5 text-sm hover:bg-gray-100">
      {value || <span className="text-gray-400">{placeholder ?? "—"}</span>}
    </span>
  );
}

export default function ClientHeader({ client }: { client: Client }) {
  const router = useRouter();

  async function update(field: keyof Client, value: string | number | null) {
    const supabase = createClient();
    await supabase.from("clients").update({ [field]: value }).eq("id", client.id);
    router.refresh();
  }

  const labelClass = "text-xs font-medium uppercase text-gray-400";

  return (
    <div className="rounded-lg border bg-white p-5">
      <div className="mb-4 flex items-start justify-between">
        <div className="flex-1">
          <div className="text-2xl font-bold text-gray-900">
            <InlineText value={client.business_name} onSave={(v) => update("business_name", v)} placeholder="Business name" />
          </div>
        </div>
        <DeleteButton table="clients" id={client.id} label="client" redirectTo="/clients" />
      </div>

      <div className="grid grid-cols-2 gap-x-8 gap-y-3 md:grid-cols-4">
        <div>
          <div className={labelClass}>Owner</div>
          <InlineText value={client.owner_name} onSave={(v) => update("owner_name", v)} placeholder="Owner name" />
        </div>
        <div>
          <div className={labelClass}>Phone</div>
          <InlineText value={client.phone} onSave={(v) => update("phone", v)} placeholder="Phone" />
        </div>
        <div>
          <div className={labelClass}>Email</div>
          <InlineText value={client.email} onSave={(v) => update("email", v)} type="email" placeholder="Email" />
        </div>
        <div>
          <div className={labelClass}>Town</div>
          <InlineText value={client.town} onSave={(v) => update("town", v)} placeholder="Town" />
        </div>
        <div>
          <div className={labelClass}>Status</div>
          <select value={client.status} onChange={(e) => update("status", e.target.value)}
            className="mt-0.5 rounded border-gray-300 px-1.5 py-0.5 text-sm">
            {statuses.map((s) => <option key={s} value={s}>{s}</option>)}
          </select>
        </div>
        <div>
          <div className={labelClass}>Plan</div>
          <select value={client.plan} onChange={(e) => update("plan", e.target.value)}
            className="mt-0.5 rounded border-gray-300 px-1.5 py-0.5 text-sm">
            {plans.map((p) => <option key={p} value={p}>{p}</option>)}
          </select>
        </div>
        <div>
          <div className={labelClass}>Monthly Price</div>
          <InlineText value={String(client.monthly_price ?? 0)} onSave={(v) => update("monthly_price", parseFloat(v) || 0)} type="number" />
        </div>
        <div>
          <div className={labelClass}>Date Onboarded</div>
          <InlineText value={client.date_onboarded ?? ""} onSave={(v) => update("date_onboarded", v || null)} type="date" placeholder="Not set" />
        </div>
      </div>

      <div className="mt-4">
        <div className={labelClass}>Notes</div>
        <InlineText value={client.notes} onSave={(v) => update("notes", v)} placeholder="Add notes..." />
      </div>
    </div>
  );
}

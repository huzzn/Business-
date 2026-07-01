import { createClient } from "@/lib/supabase/server";
import Link from "next/link";
import AddClientButton from "@/components/AddClientButton";
import { Client, Obligation } from "@/lib/types";

export default async function ClientsPage() {
  const supabase = await createClient();
  const [{ data: clients }, { data: obligations }] = await Promise.all([
    supabase.from("clients").select("*").order("business_name"),
    supabase.from("obligations").select("client_id, expiration_date"),
  ]);

  const clientList = (clients ?? []) as Client[];
  const obs = (obligations ?? []) as Pick<Obligation, "client_id" | "expiration_date">[];

  function obligationStats(clientId: string) {
    const matched = obs.filter((o) => o.client_id === clientId);
    const count = matched.length;
    const next = matched
      .map((o) => o.expiration_date)
      .filter(Boolean)
      .sort()[0];
    return { count, next };
  }

  const statusColor: Record<string, string> = {
    Lead: "text-gray-600",
    Trial: "text-blue-600",
    Active: "text-green-600",
    Churned: "text-red-600",
  };

  return (
    <div>
      <div className="mb-6 flex items-center justify-between">
        <h1 className="text-2xl font-bold text-gray-900">Clients</h1>
        <AddClientButton />
      </div>

      <div className="overflow-hidden rounded-lg border bg-white">
        <table className="w-full text-left text-sm">
          <thead className="border-b bg-gray-50 text-xs font-medium uppercase text-gray-500">
            <tr>
              <th className="px-4 py-2">Business Name</th>
              <th className="px-4 py-2">Town</th>
              <th className="px-4 py-2">Plan</th>
              <th className="px-4 py-2">Obligations</th>
              <th className="px-4 py-2">Next Expiration</th>
              <th className="px-4 py-2">Status</th>
            </tr>
          </thead>
          <tbody className="divide-y">
            {clientList.map((c) => {
              const { count, next } = obligationStats(c.id);
              return (
                <tr key={c.id} className="cursor-pointer hover:bg-gray-50">
                  <td className="px-4 py-2 font-medium">
                    <Link href={`/clients/${c.id}`} className="block">{c.business_name}</Link>
                  </td>
                  <td className="px-4 py-2 text-gray-500">
                    <Link href={`/clients/${c.id}`} className="block">{c.town || "—"}</Link>
                  </td>
                  <td className="px-4 py-2 text-gray-500">
                    <Link href={`/clients/${c.id}`} className="block">{c.plan}</Link>
                  </td>
                  <td className="px-4 py-2">
                    <Link href={`/clients/${c.id}`} className="block">{count}</Link>
                  </td>
                  <td className="px-4 py-2 text-gray-500">
                    <Link href={`/clients/${c.id}`} className="block">{next ?? "—"}</Link>
                  </td>
                  <td className="px-4 py-2">
                    <Link href={`/clients/${c.id}`} className={`block font-medium ${statusColor[c.status]}`}>{c.status}</Link>
                  </td>
                </tr>
              );
            })}
            {clientList.length === 0 && (
              <tr><td colSpan={6} className="px-4 py-8 text-center text-gray-500">No clients yet.</td></tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}

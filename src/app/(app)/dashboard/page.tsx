import { createClient } from "@/lib/supabase/server";
import { computeStatus, daysUntil } from "@/lib/status";
import StatusBadge from "@/components/StatusBadge";
import { ObligationWithRelations } from "@/lib/types";
import AddObligationButton from "@/components/AddObligationButton";
import { Employee } from "@/lib/types";

export default async function DashboardPage() {
  const supabase = await createClient();

  const [{ data: clients }, { data: obligations }, { data: employees }, { count: activeCount }] = await Promise.all([
    supabase.from("clients").select("*"),
    supabase.from("obligations").select("*, clients(business_name), employees(full_name)"),
    supabase.from("employees").select("*"),
    supabase.from("clients").select("*", { count: "exact", head: true }).eq("status", "Active"),
  ]);

  const allObligations = (obligations ?? []) as ObligationWithRelations[];
  const now = new Date();
  now.setHours(0, 0, 0, 0);

  const urgent = allObligations
    .filter((o) => {
      const s = computeStatus(o);
      return s === "Overdue" || s === "Due Soon";
    })
    .sort((a, b) => new Date(a.expiration_date).getTime() - new Date(b.expiration_date).getTime());

  const overdue = allObligations.filter((o) => computeStatus(o) === "Overdue").length;
  const dueSoon30 = allObligations.filter((o) => {
    const d = daysUntil(o.expiration_date);
    return d >= 0 && d <= 30 && computeStatus(o) !== "Renewed";
  }).length;

  const stats = [
    { label: "Active Clients", value: activeCount ?? 0 },
    { label: "Obligations Tracked", value: allObligations.length },
    { label: "Due in 30 Days", value: dueSoon30 },
    { label: "Overdue", value: overdue },
  ];

  const clientList = clients ?? [];

  return (
    <div>
      <div className="mb-6 flex items-center justify-between">
        <h1 className="text-2xl font-bold text-gray-900">Dashboard</h1>
        <AddObligationButton clients={clientList} employees={(employees ?? []) as Employee[]} />
      </div>

      <div className="mb-8 grid grid-cols-4 gap-4">
        {stats.map((s) => (
          <div key={s.label} className="rounded-lg border bg-white p-4">
            <p className="text-sm text-gray-500">{s.label}</p>
            <p className={`text-2xl font-bold ${s.label === "Overdue" && s.value > 0 ? "text-red-600" : "text-gray-900"}`}>{s.value}</p>
          </div>
        ))}
      </div>

      <h2 className="mb-3 text-lg font-semibold text-gray-900">Action Needed</h2>
      {urgent.length === 0 ? (
        <p className="text-sm text-gray-500">No urgent obligations.</p>
      ) : (
        <div className="overflow-hidden rounded-lg border bg-white">
          <table className="w-full text-left text-sm">
            <thead className="border-b bg-gray-50 text-xs font-medium uppercase text-gray-500">
              <tr>
                <th className="px-4 py-2">Client</th>
                <th className="px-4 py-2">Obligation</th>
                <th className="px-4 py-2">Employee</th>
                <th className="px-4 py-2">Expires</th>
                <th className="px-4 py-2">Days</th>
                <th className="px-4 py-2">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y">
              {urgent.map((o) => {
                const days = daysUntil(o.expiration_date);
                return (
                  <tr key={o.id} className="hover:bg-gray-50">
                    <td className="px-4 py-2 font-medium">{o.clients?.business_name ?? "—"}</td>
                    <td className="px-4 py-2">{o.obligation_name}</td>
                    <td className="px-4 py-2 text-gray-500">{o.employees?.full_name ?? "—"}</td>
                    <td className="px-4 py-2">{o.expiration_date}</td>
                    <td className={`px-4 py-2 font-mono ${days < 0 ? "text-red-600 font-bold" : "text-amber-600"}`}>{days}</td>
                    <td className="px-4 py-2"><StatusBadge status={computeStatus(o)} /></td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}

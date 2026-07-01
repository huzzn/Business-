import { createClient } from "@/lib/supabase/server";
import Link from "next/link";
import { Client, Employee, Obligation } from "@/lib/types";

export default async function EmployeesPage() {
  const supabase = await createClient();
  const [{ data: employees }, { data: clients }, { data: obligations }] = await Promise.all([
    supabase.from("employees").select("*").order("full_name"),
    supabase.from("clients").select("id, business_name"),
    supabase.from("obligations").select("employee_id, expiration_date"),
  ]);

  const empList = (employees ?? []) as Employee[];
  const clientMap = new Map((clients ?? []).map((c: Pick<Client, "id" | "business_name">) => [c.id, c.business_name]));
  const obs = (obligations ?? []) as Pick<Obligation, "employee_id" | "expiration_date">[];

  function stats(empId: string) {
    const matched = obs.filter((o) => o.employee_id === empId);
    const next = matched.map((o) => o.expiration_date).filter(Boolean).sort()[0];
    return { count: matched.length, next };
  }

  return (
    <div>
      <h1 className="mb-6 text-2xl font-bold text-gray-900">Employees</h1>
      <div className="overflow-hidden rounded-lg border bg-white">
        <table className="w-full text-left text-sm">
          <thead className="border-b bg-gray-50 text-xs font-medium uppercase text-gray-500">
            <tr>
              <th className="px-4 py-2">Full Name</th>
              <th className="px-4 py-2">Client</th>
              <th className="px-4 py-2">Role</th>
              <th className="px-4 py-2">Obligations</th>
              <th className="px-4 py-2">Next Expiration</th>
            </tr>
          </thead>
          <tbody className="divide-y">
            {empList.map((emp) => {
              const { count, next } = stats(emp.id);
              return (
                <tr key={emp.id} className="cursor-pointer hover:bg-gray-50">
                  <td className="px-4 py-2 font-medium">
                    <Link href={`/clients/${emp.client_id}`} className="block">{emp.full_name}</Link>
                  </td>
                  <td className="px-4 py-2 text-gray-500">
                    <Link href={`/clients/${emp.client_id}`} className="block">{clientMap.get(emp.client_id) ?? "—"}</Link>
                  </td>
                  <td className="px-4 py-2 text-gray-500">
                    <Link href={`/clients/${emp.client_id}`} className="block">{emp.role}</Link>
                  </td>
                  <td className="px-4 py-2">
                    <Link href={`/clients/${emp.client_id}`} className="block">{count}</Link>
                  </td>
                  <td className="px-4 py-2 text-gray-500">
                    <Link href={`/clients/${emp.client_id}`} className="block">{next ?? "—"}</Link>
                  </td>
                </tr>
              );
            })}
            {empList.length === 0 && (
              <tr><td colSpan={5} className="px-4 py-8 text-center text-gray-500">No employees yet.</td></tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}

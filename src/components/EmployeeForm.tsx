"use client";

import { createClient } from "@/lib/supabase/client";
import { Employee, EmployeeRole } from "@/lib/types";
import { useRouter } from "next/navigation";
import { useState } from "react";

const roles: EmployeeRole[] = ["Teacher", "Lead Teacher", "Director", "Assistant", "Volunteer"];

export default function EmployeeForm({ clientId, employee, onDone }: { clientId: string; employee?: Employee; onDone: () => void }) {
  const router = useRouter();
  const [loading, setLoading] = useState(false);

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setLoading(true);
    const fd = new FormData(e.currentTarget);
    const data = {
      client_id: clientId,
      full_name: fd.get("full_name") as string,
      role: fd.get("role") as EmployeeRole,
      hire_date: (fd.get("hire_date") as string) || null,
      notes: fd.get("notes") as string,
    };

    const supabase = createClient();
    if (employee) {
      await supabase.from("employees").update(data).eq("id", employee.id);
    } else {
      await supabase.from("employees").insert(data);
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
        <label className={labelClass}>Full Name</label>
        <input name="full_name" required defaultValue={employee?.full_name ?? ""} className={inputClass} />
      </div>
      <div className="grid grid-cols-2 gap-3">
        <div>
          <label className={labelClass}>Role</label>
          <select name="role" defaultValue={employee?.role ?? "Teacher"} className={inputClass}>
            {roles.map((r) => <option key={r} value={r}>{r}</option>)}
          </select>
        </div>
        <div>
          <label className={labelClass}>Hire Date</label>
          <input name="hire_date" type="date" defaultValue={employee?.hire_date ?? ""} className={inputClass} />
        </div>
      </div>
      <div>
        <label className={labelClass}>Notes</label>
        <textarea name="notes" rows={2} defaultValue={employee?.notes ?? ""} className={inputClass} />
      </div>
      <div className="flex justify-end gap-2 pt-2">
        <button type="button" onClick={onDone} className="rounded-md border px-3 py-1.5 text-sm text-gray-600 hover:bg-gray-50">Cancel</button>
        <button type="submit" disabled={loading} className="rounded-md bg-blue-600 px-4 py-1.5 text-sm font-medium text-white hover:bg-blue-700 disabled:opacity-50">
          {loading ? "Saving..." : employee ? "Update" : "Create"}
        </button>
      </div>
    </form>
  );
}

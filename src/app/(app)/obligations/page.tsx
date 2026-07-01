import { createClient } from "@/lib/supabase/server";
import ObligationsTable from "@/components/ObligationsTable";
import AddObligationButton from "@/components/AddObligationButton";
import { Client, Employee, ObligationWithRelations } from "@/lib/types";

export default async function ObligationsPage() {
  const supabase = await createClient();
  const [{ data: obligations }, { data: clients }, { data: employees }] = await Promise.all([
    supabase.from("obligations").select("*, clients(business_name), employees(full_name)"),
    supabase.from("clients").select("*").order("business_name"),
    supabase.from("employees").select("*").order("full_name"),
  ]);

  return (
    <div>
      <div className="mb-6 flex items-center justify-between">
        <h1 className="text-2xl font-bold text-gray-900">Obligations</h1>
        <AddObligationButton clients={(clients ?? []) as Client[]} employees={(employees ?? []) as Employee[]} />
      </div>
      <ObligationsTable
        obligations={(obligations ?? []) as ObligationWithRelations[]}
        clients={(clients ?? []) as Client[]}
        employees={(employees ?? []) as Employee[]}
      />
    </div>
  );
}

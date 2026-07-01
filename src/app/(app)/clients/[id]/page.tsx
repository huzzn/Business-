import { createClient } from "@/lib/supabase/server";
import { notFound } from "next/navigation";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import ClientHeader from "@/components/ClientHeader";
import ComplianceMap from "@/components/ComplianceMap";
import EmployeeSection from "@/components/EmployeeSection";
import AddObligationButton from "@/components/AddObligationButton";
import AddEmployeeButton from "@/components/AddEmployeeButton";
import { Client, Employee, ObligationWithRelations } from "@/lib/types";

export default async function ClientDetailPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const supabase = await createClient();

  const [{ data: client }, { data: employees }, { data: obligations }, { data: allClients }] = await Promise.all([
    supabase.from("clients").select("*").eq("id", id).single(),
    supabase.from("employees").select("*").eq("client_id", id).order("full_name"),
    supabase.from("obligations").select("*, employees(full_name)").eq("client_id", id).order("expiration_date"),
    supabase.from("clients").select("*").order("business_name"),
  ]);

  if (!client) notFound();

  const employeeList = (employees ?? []) as Employee[];
  const obligationList = (obligations ?? []) as ObligationWithRelations[];
  const clientList = (allClients ?? []) as Client[];

  return (
    <div className="space-y-6">
      <Link href="/clients" className="inline-flex items-center gap-1 text-sm text-gray-500 hover:text-gray-900">
        <ArrowLeft size={16} /> Back to Clients
      </Link>

      <ClientHeader client={client as Client} />

      <div>
        <div className="mb-3 flex items-center justify-between">
          <h2 className="text-lg font-semibold text-gray-900">Compliance Map</h2>
          <AddObligationButton clients={clientList} employees={employeeList} defaultClientId={id} />
        </div>
        <ComplianceMap obligations={obligationList} clients={clientList} employees={employeeList} />
      </div>

      <div>
        <div className="mb-3 flex items-center justify-between">
          <h2 className="text-lg font-semibold text-gray-900">Employees</h2>
          <AddEmployeeButton clientId={id} />
        </div>
        <EmployeeSection employees={employeeList} obligations={obligationList} />
      </div>
    </div>
  );
}

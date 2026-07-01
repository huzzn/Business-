import { createClient } from "@/lib/supabase/server";
import AccountSettings from "@/components/AccountSettings";
import { ObligationCategory } from "@/lib/types";

const categories: { name: ObligationCategory; description: string }[] = [
  { name: "License", description: "State daycare/childcare operating licenses" },
  { name: "Staff Cert", description: "Employee certifications (CPR, First Aid, etc.)" },
  { name: "Background Check", description: "CORI/SORI and other background screenings" },
  { name: "Inspection", description: "Fire, health, and facility inspections" },
  { name: "Insurance", description: "Liability and other insurance policies" },
  { name: "Business Reg", description: "Business registrations and filings" },
  { name: "Food", description: "Food service permits and ServSafe certs" },
  { name: "Vehicle", description: "Vehicle registration and transport permits" },
  { name: "Other", description: "Anything that doesn't fit another category" },
];

export default async function SettingsPage() {
  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();

  return (
    <div className="space-y-8">
      <h1 className="text-2xl font-bold text-gray-900">Settings</h1>

      <section>
        <h2 className="mb-3 text-lg font-semibold text-gray-900">Account</h2>
        <AccountSettings currentEmail={user?.email ?? ""} />
      </section>

      <section>
        <h2 className="mb-3 text-lg font-semibold text-gray-900">Obligation Categories</h2>
        <div className="max-w-2xl overflow-hidden rounded-lg border bg-white">
          <table className="w-full text-left text-sm">
            <thead className="border-b bg-gray-50 text-xs font-medium uppercase text-gray-500">
              <tr>
                <th className="px-4 py-2">Category</th>
                <th className="px-4 py-2">Description</th>
              </tr>
            </thead>
            <tbody className="divide-y">
              {categories.map((c) => (
                <tr key={c.name}>
                  <td className="px-4 py-2 font-medium">{c.name}</td>
                  <td className="px-4 py-2 text-gray-500">{c.description}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>
    </div>
  );
}

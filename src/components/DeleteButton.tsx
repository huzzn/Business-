"use client";

import { createClient } from "@/lib/supabase/client";
import { useRouter } from "next/navigation";
import { Trash2 } from "lucide-react";
import { useState } from "react";

export default function DeleteButton({ table, id, label, redirectTo }: {
  table: "clients" | "employees" | "obligations";
  id: string;
  label?: string;
  redirectTo?: string;
}) {
  const router = useRouter();
  const [loading, setLoading] = useState(false);

  async function handleDelete() {
    if (!confirm(`Delete this ${label ?? "record"}? This cannot be undone.`)) return;
    setLoading(true);
    const supabase = createClient();
    await supabase.from(table).delete().eq("id", id);
    if (redirectTo) {
      router.push(redirectTo);
    }
    router.refresh();
    setLoading(false);
  }

  return (
    <button onClick={handleDelete} disabled={loading} title="Delete"
      className="text-gray-400 hover:text-red-600 disabled:opacity-50">
      <Trash2 size={16} />
    </button>
  );
}

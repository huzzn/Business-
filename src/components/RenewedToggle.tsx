"use client";

import { createClient } from "@/lib/supabase/client";
import { useRouter } from "next/navigation";
import { CheckCircle2, RotateCcw } from "lucide-react";
import { useState } from "react";

export default function RenewedToggle({ id, isRenewed }: { id: string; isRenewed: boolean }) {
  const router = useRouter();
  const [loading, setLoading] = useState(false);

  async function toggle() {
    setLoading(true);
    const supabase = createClient();
    await supabase
      .from("obligations")
      .update({ status_override: isRenewed ? null : "Renewed" })
      .eq("id", id);
    router.refresh();
    setLoading(false);
  }

  return (
    <button onClick={toggle} disabled={loading} title={isRenewed ? "Clear Renewed" : "Mark Renewed"}
      className={`${isRenewed ? "text-gray-400 hover:text-amber-600" : "text-gray-400 hover:text-green-600"} disabled:opacity-50`}>
      {isRenewed ? <RotateCcw size={16} /> : <CheckCircle2 size={16} />}
    </button>
  );
}

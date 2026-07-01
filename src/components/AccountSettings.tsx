"use client";

import { createClient } from "@/lib/supabase/client";
import { useState } from "react";

export default function AccountSettings({ currentEmail }: { currentEmail: string }) {
  const [email, setEmail] = useState(currentEmail);
  const [password, setPassword] = useState("");
  const [emailMsg, setEmailMsg] = useState("");
  const [pwMsg, setPwMsg] = useState("");

  async function updateEmail(e: React.FormEvent) {
    e.preventDefault();
    setEmailMsg("");
    const supabase = createClient();
    const { error } = await supabase.auth.updateUser({ email });
    setEmailMsg(error ? error.message : "Confirmation email sent. Check your inbox to confirm the change.");
  }

  async function updatePassword(e: React.FormEvent) {
    e.preventDefault();
    setPwMsg("");
    const supabase = createClient();
    const { error } = await supabase.auth.updateUser({ password });
    if (error) { setPwMsg(error.message); } else { setPwMsg("Password updated."); setPassword(""); }
  }

  const inputClass = "mt-1 block w-full rounded-md border border-gray-300 px-3 py-1.5 text-sm focus:border-blue-500 focus:outline-none focus:ring-1 focus:ring-blue-500";
  const btnClass = "rounded-md bg-blue-600 px-4 py-1.5 text-sm font-medium text-white hover:bg-blue-700";

  return (
    <div className="space-y-6">
      <form onSubmit={updateEmail} className="max-w-md rounded-lg border bg-white p-5">
        <h3 className="mb-3 font-semibold text-gray-900">Email</h3>
        <input type="email" value={email} onChange={(e) => setEmail(e.target.value)} className={inputClass} />
        {emailMsg && <p className="mt-2 text-sm text-gray-600">{emailMsg}</p>}
        <button type="submit" className={`mt-3 ${btnClass}`}>Update Email</button>
      </form>

      <form onSubmit={updatePassword} className="max-w-md rounded-lg border bg-white p-5">
        <h3 className="mb-3 font-semibold text-gray-900">Password</h3>
        <input type="password" value={password} onChange={(e) => setPassword(e.target.value)} placeholder="New password" minLength={6} required className={inputClass} />
        {pwMsg && <p className="mt-2 text-sm text-gray-600">{pwMsg}</p>}
        <button type="submit" className={`mt-3 ${btnClass}`}>Update Password</button>
      </form>
    </div>
  );
}

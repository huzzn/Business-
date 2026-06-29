"use client";

import { useState } from "react";
import { Plus } from "lucide-react";
import Modal from "./Modal";
import ObligationForm from "./ObligationForm";
import { Client, Employee } from "@/lib/types";

export default function AddObligationButton({ clients, employees, defaultClientId }: {
  clients: Client[];
  employees?: Employee[];
  defaultClientId?: string;
}) {
  const [open, setOpen] = useState(false);
  return (
    <>
      <button onClick={() => setOpen(true)}
        className="flex items-center gap-1.5 rounded-md bg-blue-600 px-3 py-2 text-sm font-medium text-white hover:bg-blue-700">
        <Plus size={16} /> Add Obligation
      </button>
      <Modal open={open} onClose={() => setOpen(false)} title="Add Obligation">
        <ObligationForm clients={clients} employees={employees} defaultClientId={defaultClientId} onDone={() => setOpen(false)} />
      </Modal>
    </>
  );
}

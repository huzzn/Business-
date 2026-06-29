"use client";

import { useState } from "react";
import { Pencil } from "lucide-react";
import Modal from "./Modal";
import ObligationForm from "./ObligationForm";
import { Client, Employee, Obligation } from "@/lib/types";

export default function EditObligationButton({ obligation, clients, employees }: {
  obligation: Obligation;
  clients: Client[];
  employees?: Employee[];
}) {
  const [open, setOpen] = useState(false);
  return (
    <>
      <button onClick={() => setOpen(true)} title="Edit" className="text-gray-400 hover:text-blue-600">
        <Pencil size={16} />
      </button>
      <Modal open={open} onClose={() => setOpen(false)} title="Edit Obligation">
        <ObligationForm clients={clients} employees={employees} obligation={obligation} onDone={() => setOpen(false)} />
      </Modal>
    </>
  );
}

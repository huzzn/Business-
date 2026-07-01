"use client";

import { useState } from "react";
import { Plus } from "lucide-react";
import Modal from "./Modal";
import ClientForm from "./ClientForm";

export default function AddClientButton() {
  const [open, setOpen] = useState(false);
  return (
    <>
      <button onClick={() => setOpen(true)}
        className="flex items-center gap-1.5 rounded-md bg-blue-600 px-3 py-2 text-sm font-medium text-white hover:bg-blue-700">
        <Plus size={16} /> New Client
      </button>
      <Modal open={open} onClose={() => setOpen(false)} title="Add Client">
        <ClientForm onDone={() => setOpen(false)} />
      </Modal>
    </>
  );
}

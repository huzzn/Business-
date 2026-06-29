"use client";

import { useState } from "react";
import { Plus } from "lucide-react";
import Modal from "./Modal";
import EmployeeForm from "./EmployeeForm";

export default function AddEmployeeButton({ clientId }: { clientId: string }) {
  const [open, setOpen] = useState(false);
  return (
    <>
      <button onClick={() => setOpen(true)}
        className="flex items-center gap-1.5 rounded-md border border-gray-300 px-3 py-2 text-sm font-medium text-gray-700 hover:bg-gray-50">
        <Plus size={16} /> Add Employee
      </button>
      <Modal open={open} onClose={() => setOpen(false)} title="Add Employee">
        <EmployeeForm clientId={clientId} onDone={() => setOpen(false)} />
      </Modal>
    </>
  );
}

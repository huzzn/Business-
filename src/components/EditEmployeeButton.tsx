"use client";

import { useState } from "react";
import { Pencil } from "lucide-react";
import Modal from "./Modal";
import EmployeeForm from "./EmployeeForm";
import { Employee } from "@/lib/types";

export default function EditEmployeeButton({ employee }: { employee: Employee }) {
  const [open, setOpen] = useState(false);
  return (
    <>
      <button onClick={() => setOpen(true)} title="Edit" className="text-gray-400 hover:text-blue-600">
        <Pencil size={16} />
      </button>
      <Modal open={open} onClose={() => setOpen(false)} title="Edit Employee">
        <EmployeeForm clientId={employee.client_id} employee={employee} onDone={() => setOpen(false)} />
      </Modal>
    </>
  );
}

"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { toast } from "sonner";

import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Table, TableElement, TBody, TD, TH, THead, TR } from "@/components/ui/table";

type Customer = {
  _id: string;
  fullName: string;
  phoneNumber: string;
  category: string;
  notes: string;
};

export function CustomerList({ customers }: { customers: Customer[] }) {
  const router = useRouter();

  async function deleteCustomer(id: string) {
    const response = await fetch(`/api/customers/${id}`, { method: "DELETE" });
    const data = await response.json();

    if (!response.ok) {
      toast.error(data.error ?? "Unable to delete customer.");
      return;
    }

    toast.success("Customer deleted.");
    router.refresh();
  }

  return (
    <Card className="p-0">
      <Table>
        <TableElement>
          <THead>
            <TR>
              <TH>Name</TH>
              <TH>Phone</TH>
              <TH>Category</TH>
              <TH>Notes</TH>
              <TH>Action</TH>
            </TR>
          </THead>
          <TBody>
            {customers.map((customer) => (
              <TR key={customer._id}>
                <TD>{customer.fullName}</TD>
                <TD>{customer.phoneNumber}</TD>
                <TD>{customer.category}</TD>
                <TD className="max-w-[280px] text-slate-400">{customer.notes || "—"}</TD>
                <TD>
                  <div className="flex gap-2">
                    <Button asChild size="sm" variant="secondary">
                      <Link href={`/customers/${customer._id}`}>Edit</Link>
                    </Button>
                    <Button
                      size="sm"
                      variant="danger"
                      onClick={() => deleteCustomer(customer._id)}
                    >
                      Delete
                    </Button>
                  </div>
                </TD>
              </TR>
            ))}
          </TBody>
        </TableElement>
      </Table>
    </Card>
  );
}

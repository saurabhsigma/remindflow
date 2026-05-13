import Link from "next/link";
import { notFound } from "next/navigation";

import { CustomerForm } from "@/components/dashboard/customer-form";
import { DashboardHeader } from "@/components/dashboard/header";
import { Button } from "@/components/ui/button";
import { connectToDatabase } from "@/lib/db";
import { Customer } from "@/lib/models/customer";
import { requireUser } from "@/lib/current-user";

export default async function EditCustomerPage({
  params
}: {
  params: Promise<{ id: string }>;
}) {
  const user = await requireUser();
  const { id } = await params;

  await connectToDatabase();
  const customer = await Customer.findOne({ _id: id, userId: user.id }).lean();

  if (!customer) {
    notFound();
  }

  return (
    <div className="space-y-8">
      <div className="flex items-center justify-between gap-4">
        <DashboardHeader
          title="Edit customer"
          description="Adjust contact details, categories, and internal notes as your reminder workflows evolve."
        />
        <Button asChild variant="secondary">
          <Link href="/customers">Back</Link>
        </Button>
      </div>
      <CustomerForm
        customerId={String(customer._id)}
        initialValues={{
          fullName: customer.fullName,
          phoneNumber: customer.phoneNumber,
          category: customer.category,
          notes: customer.notes
        }}
      />
    </div>
  );
}

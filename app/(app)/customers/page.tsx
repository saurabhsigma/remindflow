import { CustomerForm } from "@/components/dashboard/customer-form";
import { CustomerList } from "@/components/dashboard/customer-list";
import { DashboardHeader } from "@/components/dashboard/header";
import { connectToDatabase } from "@/lib/db";
import { Customer } from "@/lib/models/customer";
import { requireUser } from "@/lib/current-user";

export default async function CustomersPage() {
  const user = await requireUser();
  await connectToDatabase();

  const customers = await Customer.find({ userId: user.id }).sort({ createdAt: -1 }).lean();

  return (
    <div className="space-y-8">
      <DashboardHeader
        title="Customers"
        description="Add the contacts you follow up with most and keep their reminder context in one place."
      />
      <CustomerForm />
      <CustomerList
        customers={customers.map((customer) => ({
          _id: String(customer._id),
          fullName: customer.fullName,
          phoneNumber: customer.phoneNumber,
          category: customer.category,
          notes: customer.notes
        }))}
      />
    </div>
  );
}

"use client";

import type { ReactNode } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { toast } from "sonner";
import { useRouter } from "next/navigation";
import type { z } from "zod";

import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { useSubmit } from "@/hooks/use-submit";
import { customerSchema } from "@/lib/validations";

type CustomerValues = z.infer<typeof customerSchema>;

export function CustomerForm({
  initialValues,
  customerId
}: {
  initialValues?: CustomerValues;
  customerId?: string;
}) {
  const router = useRouter();
  const form = useForm<CustomerValues>({
    resolver: zodResolver(customerSchema),
    defaultValues: initialValues ?? {
      fullName: "",
      phoneNumber: "",
      category: "",
      notes: ""
    }
  });

  const { onSubmit, isSubmitting } = useSubmit<CustomerValues>(async (values) => {
    const response = await fetch(customerId ? `/api/customers/${customerId}` : "/api/customers", {
      method: customerId ? "PUT" : "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(values)
    });

    const data = await response.json();

    if (!response.ok) {
      throw new Error(data.error);
    }

    toast.success(customerId ? "Customer updated." : "Customer added.");
    form.reset(customerId ? values : undefined);
    router.refresh();
  });

  return (
    <Card className="p-6">
      <h2 className="text-xl font-semibold text-white">
        {customerId ? "Edit customer" : "Add a customer"}
      </h2>
      <form
        className="mt-6 grid gap-4 md:grid-cols-2"
        onSubmit={form.handleSubmit((values) => onSubmit(values).catch((error) => toast.error(error.message)))}
      >
        <Field label="Full name">
          <Input {...form.register("fullName")} placeholder="Riya Sharma" />
        </Field>
        <Field label="Phone number">
          <Input {...form.register("phoneNumber")} placeholder="+91 9876543210" />
        </Field>
        <Field label="Category">
          <Input {...form.register("category")} placeholder="Yoga Studio" />
        </Field>
        <div className="md:col-span-2">
          <Field label="Notes">
            <Textarea {...form.register("notes")} placeholder="Preferred slot, fee note, or renewal context" />
          </Field>
        </div>
        <div className="md:col-span-2 flex justify-end">
          <Button disabled={isSubmitting} type="submit">
            {isSubmitting ? "Saving..." : customerId ? "Update customer" : "Add customer"}
          </Button>
        </div>
      </form>
    </Card>
  );
}

function Field({
  label,
  children
}: {
  label: string;
  children: ReactNode;
}) {
  return (
    <div className="space-y-2">
      <Label>{label}</Label>
      {children}
    </div>
  );
}

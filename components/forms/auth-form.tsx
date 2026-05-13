"use client";

import type { ReactNode } from "react";
import Link from "next/link";
import { signIn } from "next-auth/react";
import { useRouter } from "next/navigation";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { toast } from "sonner";

import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { useSubmit } from "@/hooks/use-submit";
import { loginSchema, registerSchema } from "@/lib/validations";
import type { z } from "zod";

type AuthMode = "login" | "register";
type LoginValues = z.infer<typeof loginSchema>;
type RegisterValues = z.infer<typeof registerSchema>;
type AuthValues = LoginValues & Partial<RegisterValues>;

export function AuthForm({ mode }: { mode: AuthMode }) {
  const router = useRouter();
  const schema = mode === "login" ? loginSchema : registerSchema;

  const form = useForm<AuthValues>({
    resolver: zodResolver(schema),
    defaultValues:
      mode === "login"
        ? { email: "", password: "" }
        : {
            name: "",
            businessName: "",
            email: "",
            phone: "",
            password: ""
          }
  });

  const { onSubmit, isSubmitting } = useSubmit<AuthValues>(
    async (values) => {
      if (mode === "register") {
        const response = await fetch("/api/register", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(values)
        });

        const data = await response.json();

        if (!response.ok) {
          throw new Error(data.error);
        }

        toast.success("Account created. Logging you in...");
      }

      const result = await signIn("credentials", {
        email: values.email,
        password: values.password,
        redirect: false
      });

      if (result?.error) {
        throw new Error(result.error);
      }

      toast.success(mode === "login" ? "Welcome back." : "Welcome to RemindFlow.");
      router.push("/dashboard");
      router.refresh();
    }
  );

  return (
    <Card className="mx-auto w-full max-w-xl p-8 sm:p-10">
      <p className="text-sm uppercase tracking-[0.28em] text-muted">
        {mode === "login" ? "Welcome back" : "Start your trial"}
      </p>
      <h1 className="mt-4 font-[family-name:var(--font-display)] text-4xl text-white">
        {mode === "login" ? "Login to RemindFlow" : "Create your RemindFlow account"}
      </h1>
      <p className="mt-4 text-slate-300">
        {mode === "login"
          ? "Access your reminder dashboard, customer lists, and billing controls."
          : "Set up a simple WhatsApp reminder workflow for your business."}
      </p>

      <form
        className="mt-8 space-y-5"
        onSubmit={form.handleSubmit((values) =>
          onSubmit(values).catch((error) => toast.error(error.message))
        )}
      >
        {mode === "register" ? (
          <>
            <Field label="Your name">
              <Input {...form.register("name")} placeholder="Saurabh Singh" />
            </Field>
            <Field label="Business name">
              <Input {...form.register("businessName")} placeholder="RemindFlow Studio" />
            </Field>
            <Field label="Phone">
              <Input {...form.register("phone")} placeholder="+91 9876543210" />
            </Field>
          </>
        ) : null}
        <Field label="Email">
          <Input {...form.register("email")} placeholder="you@business.com" />
        </Field>
        <Field label="Password">
          <Input
            {...form.register("password")}
            placeholder="Minimum 8 characters"
            type="password"
          />
        </Field>
        <Button className="w-full" size="lg" type="submit" disabled={isSubmitting}>
          {isSubmitting
            ? "Please wait..."
            : mode === "login"
              ? "Login"
              : "Create account"}
        </Button>
      </form>

      <p className="mt-6 text-sm text-slate-400">
        {mode === "login" ? "New here?" : "Already have an account?"}{" "}
        <Link
          href={mode === "login" ? "/register" : "/login"}
          className="text-emerald-300"
        >
          {mode === "login" ? "Create an account" : "Login"}
        </Link>
      </p>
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

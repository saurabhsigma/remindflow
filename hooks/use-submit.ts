"use client";

import { useState, useTransition } from "react";

export function useSubmit<T>(action: (values: T) => Promise<void>) {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isPending, startTransition] = useTransition();

  async function onSubmit(values: T) {
    setIsSubmitting(true);

    try {
      await action(values);
    } finally {
      startTransition(() => {
        setIsSubmitting(false);
      });
    }
  }

  return {
    onSubmit,
    isSubmitting: isSubmitting || isPending
  };
}

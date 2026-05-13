"use client";

import { Toaster } from "sonner";

export function ToasterProvider() {
  return (
    <Toaster
      position="top-right"
      toastOptions={{
        style: {
          background: "rgba(16, 24, 24, 0.96)",
          border: "1px solid rgba(52, 211, 153, 0.18)",
          color: "#f5f7f6"
        }
      }}
    />
  );
}

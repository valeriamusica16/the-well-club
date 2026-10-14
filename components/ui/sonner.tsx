"use client";

import { Check, Copy } from "lucide-react";
import { Toaster as Sonner, type ToasterProps } from "sonner";

function Toaster(props: ToasterProps) {
  return (
    <Sonner
      theme="light"
      position="bottom-center"
      icons={{
        success: <Check className="size-4" />,
        info: <Copy className="size-4" />,
      }}
      toastOptions={{
        unstyled: true,
        classNames: {
          toast:
            "flex w-full items-center gap-3 rounded-2xl bg-foreground py-3 pr-3 pl-4 font-sans text-sm text-background shadow-[0_24px_48px_-24px_rgb(0_0_0/0.55)]",
          icon: "grid size-6 shrink-0 place-items-center rounded-full bg-background/15",
          content: "min-w-0 flex-1",
          title: "font-medium",
          description: "mt-0.5 truncate text-xs text-background/65",
          actionButton:
            "shrink-0 cursor-pointer rounded-full bg-background px-3.5 py-1.5 text-xs font-medium text-foreground transition-opacity hover:opacity-85",
        },
      }}
      {...props}
    />
  );
}

export { Toaster };

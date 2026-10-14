import * as React from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { Slot } from "radix-ui";

import { cn } from "@/lib/utils";

const buttonVariants = cva(
  "inline-flex shrink-0 cursor-pointer items-center justify-center gap-2.5 border font-display text-[0.8125rem] font-semibold tracking-[0.06em] whitespace-nowrap uppercase transition-[background-color,color,border-color,opacity] duration-200 outline-none select-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background disabled:pointer-events-none disabled:opacity-40 [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4",
  {
    variants: {
      variant: {
        default: "border-foreground bg-foreground text-background hover:bg-foreground/85",
        light: "border-background bg-background text-foreground hover:bg-background/85",
        outline: "border-foreground/80 bg-transparent text-foreground hover:bg-foreground hover:text-background",
        ghost: "border-transparent bg-transparent hover:bg-foreground/[0.06]",
        link: "border-transparent px-0 normal-case tracking-normal underline decoration-foreground/30 underline-offset-4 hover:decoration-foreground",
      },
      size: {
        sm: "h-9 px-4 text-[0.75rem]",
        default: "h-11 px-5",
        lg: "h-13 px-7",
        icon: "size-11",
        "icon-sm": "size-9",
      },
    },
    defaultVariants: {
      variant: "default",
      size: "default",
    },
  },
);

function Button({
  className,
  variant,
  size,
  asChild = false,
  ...props
}: React.ComponentProps<"button"> &
  VariantProps<typeof buttonVariants> & {
    asChild?: boolean;
  }) {
  const Comp = asChild ? Slot.Root : "button";
  return <Comp data-slot="button" className={cn(buttonVariants({ variant, size, className }))} {...props} />;
}

export { Button, buttonVariants };

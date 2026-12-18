import * as React from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";

export const buttonVariants = cva(
  "group/btn relative inline-flex shrink-0 items-center justify-center gap-2.5 overflow-hidden whitespace-nowrap rounded-full font-semibold transition-[background-color,color,box-shadow,transform] duration-300 ease-[var(--ease-out-expo)] disabled:pointer-events-none disabled:opacity-60 active:scale-[0.98] [&_svg]:size-[1.1em] [&_svg]:shrink-0",
  {
    variants: {
      variant: {
        primary: "bg-teal-700 text-white shadow-[0_10px_30px_-12px_rgba(8,127,131,0.7)] hover:bg-teal-800",
        dark: "bg-navy-800 text-white hover:bg-navy-900",
        light: "bg-white text-navy-800 hover:bg-aqua",
        champagne: "bg-champagne text-navy-900 hover:bg-champagne-soft",
        outline: "border border-navy-800/20 bg-transparent text-navy-800 hover:border-navy-800 hover:bg-navy-800 hover:text-white",
        "outline-light": "border border-white/35 bg-white/5 text-white backdrop-blur-md hover:border-white hover:bg-white hover:text-navy-900",
        ghost: "text-navy-800 hover:bg-navy-800/5",
        link: "rounded-none px-0 text-teal-700 underline-offset-4 hover:underline",
      },
      size: {
        sm: "h-10 px-4 text-sm",
        md: "h-12 px-6 text-[0.95rem]",
        lg: "h-14 px-7 text-base",
        icon: "size-11",
      },
    },
    defaultVariants: { variant: "primary", size: "md" },
  },
);

export type ButtonProps = React.ComponentProps<"button"> & VariantProps<typeof buttonVariants>;

export function Button({ className, variant, size, type = "button", ...props }: ButtonProps) {
  return <button type={type} className={cn(buttonVariants({ variant, size }), className)} {...props} />;
}

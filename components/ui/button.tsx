import * as React from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils/cn";

export const buttonVariants = cva(
  "inline-flex min-h-12 touch-manipulation items-center justify-center gap-2 rounded-sm px-5 py-2.5 text-[0.94rem] font-semibold no-underline transition-[transform,box-shadow,background-color,color,border-color] duration-150 ease-out hover:-translate-y-0.5 focus-visible:outline focus-visible:outline-[3px] focus-visible:outline-offset-2 focus-visible:outline-saffron disabled:pointer-events-none disabled:opacity-50 motion-reduce:transform-none motion-reduce:transition-none",
  { variants: { variant: { primary: "bg-blue-70 text-white shadow-1 hover:bg-blue-80 hover:shadow-2", secondary: "border border-blue-70 bg-surface text-blue-70 hover:bg-blue-05", quiet: "border border-line bg-surface text-ink-2 hover:border-blue-60 hover:text-blue-70", assisted: "bg-saffron text-white shadow-1 hover:shadow-2", danger: "bg-red text-white shadow-1 hover:shadow-2", inverse: "border border-white/40 bg-white/10 text-white hover:bg-white/20", /* On the blue hero a blue button sits at 1.3:1 against its surround and disappears; white reads at 10.6:1. */ hero: "bg-white text-blue-80 shadow-2 hover:bg-blue-10 hover:shadow-3" }, size: { default: "min-h-12", sm: "min-h-[46px] px-4 py-2 text-sm", lg: "min-h-14 px-6 text-base", icon: "size-12 p-0" } }, defaultVariants: { variant: "primary", size: "default" } },
);

export type ButtonProps = React.ButtonHTMLAttributes<HTMLButtonElement> & VariantProps<typeof buttonVariants>;
export const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(({ className, variant, size, type = "button", ...props }, ref) => <button ref={ref} type={type} className={cn(buttonVariants({ variant, size }), className)} {...props} />);
Button.displayName = "Button";

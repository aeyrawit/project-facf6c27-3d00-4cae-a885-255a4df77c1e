import * as React from "react";
import { Slot } from "@radix-ui/react-slot";
import { cva, type VariantProps } from "class-variance-authority";

import { cn } from "@/lib/utils";

const buttonVariants = cva(
  "inline-flex items-center justify-center gap-2 whitespace-nowrap text-sm font-medium transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 [&_svg]:pointer-events-none [&_svg]:size-4 [&_svg]:shrink-0 active:scale-[0.98]",
  {
    variants: {
      variant: {
        default:
          "bg-primary text-primary-foreground shadow-elevation-2 hover:shadow-elevation-3 hover:bg-primary/90 rounded-full",
        destructive:
          "bg-destructive text-destructive-foreground shadow-elevation-2 hover:shadow-elevation-3 hover:bg-destructive/90 rounded-full",
        outline:
          "border border-border bg-transparent hover:bg-secondary text-foreground rounded-full",
        secondary:
          "bg-secondary text-secondary-foreground hover:bg-secondary/80 rounded-full",
        ghost: "hover:bg-secondary text-foreground rounded-full",
        link: "text-primary underline-offset-4 hover:underline",
        // Google Material Design Buttons
        filled:
          "bg-primary text-primary-foreground shadow-elevation-2 hover:shadow-elevation-3 hover:bg-primary/90 rounded-full",
        tonal:
          "bg-primary/15 text-primary hover:bg-primary/25 rounded-full",
        elevated:
          "bg-card text-foreground shadow-elevation-2 hover:shadow-elevation-3 rounded-full",
        text:
          "text-primary hover:bg-primary/10 rounded-full",
        // Status variants
        success:
          "bg-success text-success-foreground shadow-elevation-2 hover:bg-success/90 rounded-full",
        warning:
          "bg-warning text-warning-foreground shadow-elevation-2 hover:bg-warning/90 rounded-full",
        info:
          "bg-info text-info-foreground shadow-elevation-2 hover:bg-info/90 rounded-full",
      },
      size: {
        default: "h-10 px-5 py-2",
        sm: "h-9 px-4 text-xs",
        lg: "h-12 px-8 text-base",
        xl: "h-14 px-10 text-lg",
        icon: "h-10 w-10",
        "icon-sm": "h-8 w-8",
        "icon-lg": "h-12 w-12",
      },
    },
    defaultVariants: {
      variant: "default",
      size: "default",
    },
  }
);

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement>,
    VariantProps<typeof buttonVariants> {
  asChild?: boolean;
}

const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant, size, asChild = false, ...props }, ref) => {
    const Comp = asChild ? Slot : "button";
    return (
      <Comp
        className={cn(buttonVariants({ variant, size, className }))}
        ref={ref}
        {...props}
      />
    );
  }
);
Button.displayName = "Button";

export { Button, buttonVariants };

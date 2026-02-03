import * as React from "react"
import { Slot } from "@radix-ui/react-slot"
import { cva, type VariantProps } from "class-variance-authority"

import { cn } from "@/lib/utils"

const buttonVariants = cva(
  "inline-flex items-center justify-center gap-2 whitespace-nowrap text-xs font-medium transition-all focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring disabled:pointer-events-none disabled:opacity-50 [&_svg]:pointer-events-none [&_svg]:size-4 [&_svg]:shrink-0 font-pixel uppercase tracking-wider active:translate-x-[2px] active:translate-y-[2px] active:shadow-[2px_2px_0_0_var(--border-dark)]",
  {
    variants: {
      variant: {
        default:
          "bg-pokemon-red text-white border-4 border-border-dark shadow-[4px_4px_0_0_var(--border-dark)] hover:bg-pokemon-red/90 hover:shadow-[6px_6px_0_0_var(--border-dark)] hover:-translate-y-[2px] hover:-translate-x-[2px]",
        destructive:
          "bg-destructive text-destructive-foreground border-4 border-border-dark shadow-[4px_4px_0_0_var(--border-dark)] hover:bg-destructive/90 hover:shadow-[6px_6px_0_0_var(--border-dark)] hover:-translate-y-[2px] hover:-translate-x-[2px]",
        outline:
          "border-4 border-border-dark bg-background shadow-[4px_4px_0_0_var(--border-dark)] hover:bg-accent hover:text-accent-foreground hover:shadow-[6px_6px_0_0_var(--border-dark)] hover:-translate-y-[2px] hover:-translate-x-[2px]",
        secondary:
          "bg-pokemon-yellow text-text-charcoal border-4 border-border-dark shadow-[4px_4px_0_0_var(--border-dark)] hover:bg-pokemon-yellow/80 hover:shadow-[6px_6px_0_0_var(--border-dark)] hover:-translate-y-[2px] hover:-translate-x-[2px]",
        ghost: "hover:bg-accent hover:text-accent-foreground border-4 border-transparent hover:border-border-dark hover:shadow-[4px_4px_0_0_var(--border-dark)]",
        link: "text-primary underline-offset-4 hover:underline",
      },
      size: {
        default: "h-12 px-6 py-3",
        sm: "h-10 px-4 text-[10px]",
        lg: "h-14 px-8",
        icon: "h-12 w-12",
      },
    },
    defaultVariants: {
      variant: "default",
      size: "default",
    },
  }
)

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement>,
    VariantProps<typeof buttonVariants> {
  asChild?: boolean
}

const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant, size, asChild = false, ...props }, ref) => {
    const Comp = asChild ? Slot : "button"
    return (
      <Comp
        className={cn(buttonVariants({ variant, size, className }))}
        ref={ref}
        {...props}
      />
    )
  }
)
Button.displayName = "Button"

export { Button, buttonVariants }

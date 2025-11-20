/** biome-ignore-all lint/a11y/useButtonType: fine to use */
import { cn } from "@/lib/utils"

interface LiquidGlassButtonProps {
  children: React.ReactNode
  onClick?: (e?: React.MouseEvent<HTMLButtonElement>) => void
  className?: string
  size?: "sm" | "md" | "lg"
  variant?: "default" | "subtle"
  disabled?: boolean
  style?: React.CSSProperties
}

export const LiquidGlassButton: React.FC<LiquidGlassButtonProps> = ({
  children,
  onClick,
  className,
  size = "md",
  variant = "default",
  disabled = false,
  style,
}) => {
  const sizeClasses = {
    sm: "px-2 py-1 text-xs rounded-lg",
    md: "px-3 py-2 text-sm rounded-xl",
    lg: "px-4 py-3 text-base rounded-2xl",
  }

  const variantClasses = {
    default:
      "backdrop-blur-xl bg-background/80 border border-border saturate-150 shadow-sm",
    subtle:
      "backdrop-blur-lg bg-background/60 border border-border/60 saturate-125",
  }

  return (
    <button
      onClick={onClick}
      disabled={disabled}
      style={style}
      className={cn(
        // Base styles
        "relative transition-all duration-200 ease-out whitespace-nowrap",
        "text-foreground font-medium",
        "flex items-center gap-2",
        "pointer-events-auto cursor-pointer",

        // Glass morphism effect
        variantClasses[variant],

        // Size variants
        sizeClasses[size],

        // Interactive states
        "hover:bg-accent hover:border-border",
        "active:bg-accent/80 active:scale-[0.98]",
        "focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2 focus:ring-offset-background",

        // Disabled state
        disabled &&
          "opacity-50 cursor-not-allowed hover:bg-background/80 active:scale-100",

        // Custom classes
        className
      )}>
      {children}
    </button>
  )
}

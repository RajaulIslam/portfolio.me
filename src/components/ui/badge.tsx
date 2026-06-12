import { cn } from "@/lib/utils"

interface BadgeProps {
  children: React.ReactNode
  variant?: "default" | "outline" | "secondary"
  className?: string
}

export function Badge({ children, variant = "default", className }: BadgeProps) {
  return (
    <span
      className={cn(
        "inline-flex items-center rounded-full px-3 py-1 text-xs font-medium transition-colors",
        variant === "default" && "bg-primary/10 text-primary dark:text-primary-foreground dark:bg-primary/20",
        variant === "outline" && "border border-border text-foreground",
        variant === "secondary" && "bg-muted text-muted-foreground",
        className
      )}
    >
      {children}
    </span>
  )
}

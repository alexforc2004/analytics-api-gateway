import { cn } from "@/lib/utils"

interface StatusBadgeProps {
  status: number
  className?: string
}

export function StatusBadge({ status, className }: StatusBadgeProps) {
  const getStatusColor = () => {
    if (status >= 200 && status < 300) return "bg-emerald-500/10 text-emerald-500"
    if (status >= 300 && status < 400) return "bg-blue-500/10 text-blue-500"
    if (status >= 400 && status < 500) return "bg-amber-500/10 text-amber-500"
    return "bg-red-500/10 text-red-500"
  }

  return (
    <span
      className={cn(
        "inline-flex items-center rounded-full px-2 py-0.5 text-xs font-medium",
        getStatusColor(),
        className,
      )}
    >
      {status}
    </span>
  )
}

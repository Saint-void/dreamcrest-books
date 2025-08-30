import { X } from "lucide-react"
import { Button } from "@/components/ui/button"

export function NotificationBar() {
  return (
    <div className="bg-primary text-primary-foreground py-2 px-4 text-center relative">
      <p className="text-sm font-medium">🚀 Our E-Commerce Bookstore is Coming Soon – Stay Tuned!</p>
      <Button
        variant="ghost"
        size="sm"
        className="absolute right-2 top-1/2 -translate-y-1/2 h-6 w-6 p-0 text-primary-foreground hover:bg-primary-foreground/20"
      >
        <X className="h-4 w-4" />
      </Button>
    </div>
  )
}

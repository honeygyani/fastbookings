import { Button } from "@/components/ui/button"
import { Plane, User, Menu } from "lucide-react"

export function Header() {
  return (
    <header className="bg-background border-b border-border">
      <div className="container mx-auto px-4 py-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-2">
            <div className="bg-primary rounded-lg p-2">
              <Plane className="h-6 w-6 text-primary-foreground" />
            </div>
            <h1 className="text-2xl font-bold text-foreground font-[family-name:var(--font-work-sans)]">SkyBooker</h1>
          </div>

          <nav className="hidden md:flex items-center space-x-6">
            <a href="#" className="text-muted hover:text-foreground transition-colors">
              Flights
            </a>
            <a href="#" className="text-muted hover:text-foreground transition-colors">
              Hotels
            </a>
            <a href="#" className="text-muted hover:text-foreground transition-colors">
              Cars
            </a>
            <a href="#" className="text-muted hover:text-foreground transition-colors">
              Deals
            </a>
          </nav>

          <div className="flex items-center space-x-4">
            <Button variant="ghost" size="sm" className="hidden md:flex">
              <User className="h-4 w-4 mr-2" />
              Sign In
            </Button>
            <Button className="md:hidden" variant="ghost" size="sm">
              <Menu className="h-4 w-4" />
            </Button>
          </div>
        </div>
      </div>
    </header>
  )
}

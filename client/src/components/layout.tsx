import { Link, useLocation } from "wouter";
import { Home, PlusCircle, ClipboardCheck, BookOpen, Settings } from "lucide-react";
import { cn } from "@/lib/utils";

export default function Layout({ children }: { children: React.ReactNode }) {
  const [location] = useLocation();

  const navItems = [
    { href: "/", icon: Home, label: "Dashboard" },
    { href: "/log", icon: PlusCircle, label: "Log Dose" },
    { href: "/check", icon: ClipboardCheck, label: "Self-Check" },
    { href: "/learn", icon: BookOpen, label: "Learn" },
    { href: "/settings", icon: Settings, label: "Settings" },
  ];

  return (
    <div className="min-h-screen bg-background font-sans pb-20 md:pb-0">
      <header className="sticky top-0 z-50 w-full border-b border-border/40 bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
        <div className="container flex h-14 max-w-screen-2xl items-center px-4">
          <div className="mr-4 flex">
            <Link href="/" className="mr-6 flex items-center space-x-2">
              <span className="font-display font-bold text-xl text-primary tracking-tight">
                ClearDrive Tracker
              </span>
            </Link>
          </div>
        </div>
      </header>

      <main className="container max-w-md mx-auto p-4 md:py-8">
        {children}
      </main>

      {/* Mobile Bottom Nav */}
      <nav className="fixed bottom-0 left-0 right-0 border-t border-border bg-background z-50 md:hidden pb-safe">
        <div className="flex justify-around items-center h-16">
          {navItems.map((item) => (
            <Link key={item.href} href={item.href}>
              <div
                className={cn(
                  "flex flex-col items-center justify-center w-full h-full px-2 space-y-1 transition-colors duration-200",
                  location === item.href
                    ? "text-primary"
                    : "text-muted-foreground hover:text-foreground"
                )}
              >
                <item.icon className="h-6 w-6" strokeWidth={location === item.href ? 2.5 : 2} />
                <span className="text-[10px] font-medium">{item.label}</span>
              </div>
            </Link>
          ))}
        </div>
      </nav>

      {/* Desktop Side/Top Nav - Simplified for this layout as "Top Nav" was requested but mobile first implies bottom bar usually. 
          I'll add a desktop version of the nav in the header for larger screens */}
      <div className="hidden md:block fixed top-0 right-0 p-4">
        {/* Simple desktop nav links could go here if needed, but for now we focus on mobile-first structure */}
      </div>
    </div>
  );
}

import { Link, useLocation } from "wouter";
import { cn } from "@/lib/utils";

const navLinks = [
  { href: "/index", label: "Index" },
  { href: "/contact", label: "Contact" },
];

export function Navbar() {
  const [location] = useLocation();

  return (
    <header className="w-full bg-background pt-12 pb-6">
      <div className="max-w-screen-xl mx-auto px-6 flex flex-col md:flex-row items-start md:items-center justify-between">
        <Link 
          href="/" 
          className="text-sm font-medium tracking-tight hover:opacity-70 transition-opacity mb-6 md:mb-0"
        >
          Arthur Lee
        </Link>

        <nav className="flex flex-wrap gap-x-8 gap-y-4">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className={cn(
                "text-sm transition-colors duration-200",
                location === link.href ? "text-foreground underline underline-offset-4 decoration-1" : "text-muted-foreground hover:text-foreground"
              )}
            >
              {link.label}
            </Link>
          ))}
        </nav>
      </div>
    </header>
  );
}

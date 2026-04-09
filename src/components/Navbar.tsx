import Link from "next/link";
import { Button } from "@/components/ui/button";

export function Navbar() {
  return (
    <header className="sticky top-0 z-50 w-full border-b border-slate-200 bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container mx-auto px-4 md:px-6 flex h-16 items-center justify-between">
        
        {/* Logo */}
        <Link href="/" className="flex items-center gap-2">
          {/* Docelowo tu wstawimy ikonkę/logo, na razie elegancki tekst */}
          <span className="text-xl font-extrabold text-blue-600 tracking-tight">
            TheraOnboard
          </span>
        </Link>

        {/* Przyciski nawigacyjne */}
        <nav className="flex items-center gap-2 sm:gap-4">
          <Link href="/dashboard">
            <Button variant="ghost" className="hidden sm:inline-flex">
              Zaloguj się
            </Button>
          </Link>
          <Link href="/dashboard">
            <Button>
              Załóż konto
            </Button>
          </Link>
        </nav>

      </div>
    </header>
  );
}
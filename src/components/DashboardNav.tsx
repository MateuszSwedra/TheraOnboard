import Link from "next/link";
import { Button } from "@/components/ui/button";

export function DashboardNav() {
  return (
    <nav className="border-b bg-white">
      <div className="max-w-7xl mx-auto px-4 h-16 flex items-center justify-between">
        <div className="flex items-center gap-8">
          <Link href="/dashboard" className="font-bold text-xl text-blue-600">TheraApp</Link>
          <div className="hidden md:flex gap-4 text-sm font-medium text-slate-600">
            <Link href="/dashboard" className="text-blue-600">Pacjenci</Link>
            <Link href="/calendar" className="hover:text-blue-600">Kalendarz</Link>
          </div>
        </div>
        <Button variant="ghost" className="text-slate-600">Wyloguj się</Button>
      </div>
    </nav>
  );
}
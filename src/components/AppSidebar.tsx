"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import clsx from "clsx";
import {
  LayoutDashboard,
  Users,
  Clock,
  CalendarOff,
  Banknote,
  FolderOpen,
  Settings,
  HeartHandshake,
  Bell,
  LogOut,
  ChevronDown,
} from "lucide-react";

const navItems = [
  { href: "/app/dashboard", label: "Dashboard", icon: LayoutDashboard },
  { href: "/app/employees", label: "Mitarbeiter", icon: Users },
  { href: "/app/time-tracking", label: "Zeiterfassung", icon: Clock },
  { href: "/app/absences", label: "Abwesenheiten", icon: CalendarOff },
  { href: "/app/payroll", label: "Lohnabrechnung", icon: Banknote },
  { href: "/app/documents", label: "Dokumente", icon: FolderOpen },
];

export default function AppSidebar() {
  const pathname = usePathname();

  return (
    <aside className="w-60 min-h-screen bg-slate-900 flex flex-col text-white">
      {/* Logo */}
      <div className="h-16 flex items-center px-5 border-b border-slate-800">
        <Link href="/" className="flex items-center gap-2.5">
          <div className="w-8 h-8 bg-indigo-600 rounded-lg flex items-center justify-center flex-shrink-0">
            <HeartHandshake className="w-4.5 h-4.5 text-white" />
          </div>
          <span className="text-base font-bold text-white">hr-sucks</span>
        </Link>
      </div>

      {/* Company switcher */}
      <div className="px-4 py-3 border-b border-slate-800">
        <button className="w-full flex items-center justify-between px-3 py-2 rounded-lg hover:bg-slate-800 transition-colors">
          <div className="flex items-center gap-2">
            <div className="w-6 h-6 rounded bg-indigo-500 flex items-center justify-center text-xs font-bold">A</div>
            <span className="text-sm text-slate-300">Acme Corp</span>
          </div>
          <ChevronDown className="w-3.5 h-3.5 text-slate-500" />
        </button>
      </div>

      {/* Navigation */}
      <nav className="flex-1 py-4 px-3 space-y-1">
        {navItems.map(({ href, label, icon: Icon }) => {
          const isActive = pathname === href || pathname.startsWith(href + "/");
          return (
            <Link
              key={href}
              href={href}
              className={clsx(
                "flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium transition-all",
                isActive
                  ? "bg-indigo-600 text-white shadow-lg shadow-indigo-900/30"
                  : "text-slate-400 hover:bg-slate-800 hover:text-white"
              )}
            >
              <Icon className="w-4.5 h-4.5 flex-shrink-0" />
              {label}
            </Link>
          );
        })}
      </nav>

      {/* Bottom section */}
      <div className="p-3 border-t border-slate-800 space-y-1">
        <Link
          href="/app/settings"
          className={clsx(
            "flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium transition-all",
            pathname === "/app/settings"
              ? "bg-indigo-600 text-white"
              : "text-slate-400 hover:bg-slate-800 hover:text-white"
          )}
        >
          <Settings className="w-4.5 h-4.5" />
          Einstellungen
        </Link>
        <button className="w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium text-slate-400 hover:bg-slate-800 hover:text-white transition-all">
          <LogOut className="w-4.5 h-4.5" />
          Abmelden
        </button>
      </div>

      {/* User profile */}
      <div className="p-3 border-t border-slate-800">
        <div className="flex items-center gap-3 px-2 py-2">
          <div className="w-8 h-8 rounded-full bg-gradient-to-br from-indigo-400 to-violet-500 flex items-center justify-center text-sm font-bold flex-shrink-0">
            A
          </div>
          <div className="min-w-0">
            <div className="text-sm font-medium text-white truncate">Admin User</div>
            <div className="text-xs text-slate-500 truncate">admin@acme.de</div>
          </div>
          <Bell className="w-4 h-4 text-slate-500 ml-auto flex-shrink-0 hover:text-white cursor-pointer" />
        </div>
      </div>
    </aside>
  );
}

import {
  Users,
  UserCheck,
  Palmtree,
  Thermometer,
  TrendingUp,
  TrendingDown,
  Clock,
  CalendarDays,
  Bell,
  ChevronRight,
  Cake,
  AlertCircle,
} from "lucide-react";
import Link from "next/link";

const stats = [
  { label: "Mitarbeiter gesamt", value: "142", change: "+3", positive: true, icon: Users, color: "bg-indigo-500" },
  { label: "Heute anwesend", value: "118", change: "83%", positive: true, icon: UserCheck, color: "bg-emerald-500" },
  { label: "Im Urlaub", value: "14", change: "9,8%", positive: null, icon: Palmtree, color: "bg-amber-500" },
  { label: "Krank gemeldet", value: "10", change: "+2", positive: false, icon: Thermometer, color: "bg-rose-500" },
];

const recentAbsences = [
  { name: "Max Mustermann", type: "Urlaub", from: "14.04.2024", to: "19.04.2024", status: "genehmigt" },
  { name: "Anna Schmidt", type: "Krank", from: "14.04.2024", to: "–", status: "aktiv" },
  { name: "Jan Berger", type: "Urlaub", from: "22.04.2024", to: "26.04.2024", status: "ausstehend" },
  { name: "Lisa Wagner", type: "Elternzeit", from: "01.04.2024", to: "30.09.2024", status: "aktiv" },
  { name: "Tom Fischer", type: "Urlaub", from: "29.04.2024", to: "03.05.2024", status: "ausstehend" },
];

const birthdays = [
  { name: "Mia Lorenz", date: "15.04.", initials: "ML" },
  { name: "Karl Sommer", date: "16.04.", initials: "KS" },
  { name: "Tina Richter", date: "18.04.", initials: "TR" },
];

const pendingRequests = [
  { name: "Jan Berger", type: "Urlaubsantrag", date: "22.04. – 26.04." },
  { name: "Tom Fischer", type: "Urlaubsantrag", date: "29.04. – 03.05." },
  { name: "Eva Klein", type: "Homeoffice-Antrag", date: "15.04." },
  { name: "Lukas Wolf", type: "Überstundenausgleich", date: "20.04." },
];

const statusColors: Record<string, string> = {
  genehmigt: "bg-emerald-100 text-emerald-700",
  aktiv: "bg-blue-100 text-blue-700",
  ausstehend: "bg-amber-100 text-amber-700",
};

export default function DashboardPage() {
  return (
    <div className="p-8">
      {/* Header */}
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">Guten Morgen, Admin! 👋</h1>
          <p className="text-slate-500 text-sm mt-1">Montag, 14. April 2024 · KW 16</p>
        </div>
        <div className="flex items-center gap-3">
          <button className="relative p-2 rounded-lg hover:bg-slate-200 transition-colors">
            <Bell className="w-5 h-5 text-slate-600" />
            <span className="absolute top-1 right-1 w-2 h-2 bg-rose-500 rounded-full" />
          </button>
          <Link
            href="/app/employees/new"
            className="bg-indigo-600 hover:bg-indigo-700 text-white text-sm font-medium px-4 py-2 rounded-lg transition-colors"
          >
            + Mitarbeiter hinzufügen
          </Link>
        </div>
      </div>

      {/* KPI Cards */}
      <div className="grid grid-cols-4 gap-5 mb-8">
        {stats.map(({ label, value, change, positive, icon: Icon, color }) => (
          <div key={label} className="bg-white rounded-2xl p-5 shadow-sm border border-slate-100">
            <div className="flex items-center justify-between mb-4">
              <div className={`w-10 h-10 rounded-xl ${color} flex items-center justify-center`}>
                <Icon className="w-5 h-5 text-white" />
              </div>
              {positive !== null && (
                <span className={`flex items-center gap-1 text-xs font-medium ${positive ? "text-emerald-600" : "text-rose-600"}`}>
                  {positive ? <TrendingUp className="w-3.5 h-3.5" /> : <TrendingDown className="w-3.5 h-3.5" />}
                  {change}
                </span>
              )}
            </div>
            <div className="text-3xl font-bold text-slate-900 mb-1">{value}</div>
            <div className="text-sm text-slate-400">{label}</div>
          </div>
        ))}
      </div>

      {/* Main grid */}
      <div className="grid grid-cols-3 gap-6">
        {/* Abwesenheiten */}
        <div className="col-span-2 bg-white rounded-2xl shadow-sm border border-slate-100">
          <div className="flex items-center justify-between p-5 border-b border-slate-100">
            <h2 className="font-semibold text-slate-900 flex items-center gap-2">
              <CalendarDays className="w-4.5 h-4.5 text-slate-400" />
              Aktuelle Abwesenheiten
            </h2>
            <Link href="/app/absences" className="text-xs text-indigo-600 hover:underline flex items-center gap-1">
              Alle anzeigen <ChevronRight className="w-3 h-3" />
            </Link>
          </div>
          <div className="divide-y divide-slate-50">
            {recentAbsences.map((item) => (
              <div key={item.name} className="flex items-center justify-between px-5 py-3.5">
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 rounded-full bg-slate-100 flex items-center justify-center text-xs font-bold text-slate-600">
                    {item.name.split(" ").map((n) => n[0]).join("")}
                  </div>
                  <div>
                    <div className="text-sm font-medium text-slate-800">{item.name}</div>
                    <div className="text-xs text-slate-400">{item.type} · {item.from}{item.to !== "–" ? ` – ${item.to}` : ""}</div>
                  </div>
                </div>
                <span className={`text-xs font-medium px-2.5 py-1 rounded-full ${statusColors[item.status]}`}>
                  {item.status}
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* Right column */}
        <div className="space-y-6">
          {/* Offene Anträge */}
          <div className="bg-white rounded-2xl shadow-sm border border-slate-100">
            <div className="flex items-center justify-between p-5 border-b border-slate-100">
              <h2 className="font-semibold text-slate-900 flex items-center gap-2">
                <AlertCircle className="w-4.5 h-4.5 text-amber-500" />
                Offene Anträge
                <span className="bg-amber-100 text-amber-700 text-xs font-bold px-2 py-0.5 rounded-full">
                  {pendingRequests.length}
                </span>
              </h2>
            </div>
            <div className="divide-y divide-slate-50">
              {pendingRequests.map((req) => (
                <div key={req.name + req.type} className="px-5 py-3">
                  <div className="flex items-center justify-between">
                    <div className="text-sm font-medium text-slate-800">{req.name}</div>
                    <button className="text-xs text-indigo-600 hover:underline font-medium">
                      Prüfen
                    </button>
                  </div>
                  <div className="text-xs text-slate-400 mt-0.5">{req.type} · {req.date}</div>
                </div>
              ))}
            </div>
          </div>

          {/* Geburtstage */}
          <div className="bg-white rounded-2xl shadow-sm border border-slate-100">
            <div className="p-5 border-b border-slate-100">
              <h2 className="font-semibold text-slate-900 flex items-center gap-2">
                <Cake className="w-4.5 h-4.5 text-rose-400" />
                Geburtstage diese Woche
              </h2>
            </div>
            <div className="p-5 space-y-3">
              {birthdays.map((b) => (
                <div key={b.name} className="flex items-center gap-3">
                  <div className="w-9 h-9 rounded-full bg-indigo-100 flex items-center justify-center text-sm font-bold text-indigo-600">
                    {b.initials}
                  </div>
                  <div>
                    <div className="text-sm font-medium text-slate-800">{b.name}</div>
                    <div className="text-xs text-slate-400">{b.date}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Quick actions */}
      <div className="mt-6 grid grid-cols-4 gap-4">
        {[
          { label: "Abwesenheit eintragen", icon: CalendarDays, href: "/app/absences", color: "text-amber-600 bg-amber-50" },
          { label: "Stunden erfassen", icon: Clock, href: "/app/time-tracking", color: "text-emerald-600 bg-emerald-50" },
          { label: "Mitarbeiter anlegen", icon: Users, href: "/app/employees/new", color: "text-indigo-600 bg-indigo-50" },
          { label: "Abrechnung starten", icon: TrendingUp, href: "/app/payroll", color: "text-violet-600 bg-violet-50" },
        ].map(({ label, icon: Icon, href, color }) => (
          <Link
            key={label}
            href={href}
            className="bg-white border border-slate-100 hover:border-slate-200 hover:shadow-md rounded-xl p-4 flex items-center gap-3 transition-all"
          >
            <div className={`w-9 h-9 rounded-lg ${color} flex items-center justify-center flex-shrink-0`}>
              <Icon className="w-4.5 h-4.5" />
            </div>
            <span className="text-sm font-medium text-slate-700">{label}</span>
            <ChevronRight className="w-4 h-4 text-slate-300 ml-auto" />
          </Link>
        ))}
      </div>
    </div>
  );
}

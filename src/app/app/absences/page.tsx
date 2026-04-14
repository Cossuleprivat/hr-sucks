import Link from "next/link";
import {
  Plus,
  Filter,
  ChevronLeft,
  ChevronRight,
  Check,
  X,
  Clock,
  CalendarDays,
} from "lucide-react";

const absences = [
  { id: "1", name: "Max Mustermann", type: "Urlaub", from: "22.04.2024", to: "26.04.2024", days: 5, status: "ausstehend", avatar: "bg-indigo-500", initials: "MM" },
  { id: "2", name: "Anna Schmidt", type: "Krank", from: "14.04.2024", to: "–", days: 1, status: "aktiv", avatar: "bg-rose-500", initials: "AS" },
  { id: "3", name: "Tom Fischer", type: "Urlaub", from: "29.04.2024", to: "03.05.2024", days: 5, status: "ausstehend", avatar: "bg-emerald-500", initials: "TF" },
  { id: "4", name: "Lisa Wagner", type: "Elternzeit", from: "01.04.2024", to: "30.09.2024", days: 130, status: "aktiv", avatar: "bg-violet-500", initials: "LW" },
  { id: "5", name: "Eva Klein", type: "Urlaub", from: "06.05.2024", to: "10.05.2024", days: 5, status: "genehmigt", avatar: "bg-sky-500", initials: "EK" },
  { id: "6", name: "Jan Berger", type: "Urlaub", from: "03.06.2024", to: "14.06.2024", days: 10, status: "genehmigt", avatar: "bg-amber-500", initials: "JB" },
  { id: "7", name: "Lukas Wolf", type: "Sonderurlaub", from: "19.04.2024", to: "19.04.2024", days: 1, status: "genehmigt", avatar: "bg-teal-500", initials: "LW" },
  { id: "8", name: "Mia Lorenz", type: "Urlaub", from: "01.07.2024", to: "19.07.2024", days: 15, status: "ausstehend", avatar: "bg-pink-500", initials: "ML" },
];

const calendarWeeks = [
  { week: "KW 15", dates: ["08.04", "09.04", "10.04", "11.04", "12.04"] },
  { week: "KW 16", dates: ["15.04", "16.04", "17.04", "18.04", "19.04"] },
  { week: "KW 17", dates: ["22.04", "23.04", "24.04", "25.04", "26.04"] },
  { week: "KW 18", dates: ["29.04", "30.04", "01.05", "02.05", "03.05"] },
];

const statusConfig: Record<string, { label: string; className: string }> = {
  ausstehend: { label: "Ausstehend", className: "bg-amber-100 text-amber-700" },
  aktiv: { label: "Aktiv", className: "bg-blue-100 text-blue-700" },
  genehmigt: { label: "Genehmigt", className: "bg-emerald-100 text-emerald-700" },
  abgelehnt: { label: "Abgelehnt", className: "bg-rose-100 text-rose-700" },
};

const typeColors: Record<string, string> = {
  "Urlaub": "bg-indigo-200",
  "Krank": "bg-rose-200",
  "Elternzeit": "bg-violet-200",
  "Sonderurlaub": "bg-amber-200",
};

export default function AbsencesPage() {
  return (
    <div className="p-8">
      {/* Header */}
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">Abwesenheiten</h1>
          <p className="text-slate-500 text-sm mt-1">8 aktive / ausstehende Einträge</p>
        </div>
        <div className="flex items-center gap-3">
          <button className="flex items-center gap-2 px-4 py-2 border border-slate-200 rounded-lg text-sm text-slate-600 hover:bg-slate-50 transition-colors">
            <Filter className="w-4 h-4" />
            Filter
          </button>
          <button className="flex items-center gap-2 bg-indigo-600 hover:bg-indigo-700 text-white text-sm font-medium px-4 py-2 rounded-lg transition-colors">
            <Plus className="w-4 h-4" />
            Abwesenheit eintragen
          </button>
        </div>
      </div>

      {/* Summary cards */}
      <div className="grid grid-cols-4 gap-4 mb-6">
        {[
          { label: "Resturlaub Ø", value: "14,2 Tage", icon: CalendarDays, color: "bg-indigo-50 text-indigo-600" },
          { label: "Ausstehende Anträge", value: "3", icon: Clock, color: "bg-amber-50 text-amber-600" },
          { label: "Heute abwesend", value: "24", icon: CalendarDays, color: "bg-rose-50 text-rose-600" },
          { label: "Abwesenheitsquote", value: "16,9%", icon: CalendarDays, color: "bg-violet-50 text-violet-600" },
        ].map(({ label, value, icon: Icon, color }) => (
          <div key={label} className="bg-white rounded-2xl border border-slate-100 shadow-sm p-5">
            <div className={`w-9 h-9 rounded-xl ${color} flex items-center justify-center mb-3`}>
              <Icon className="w-4.5 h-4.5" />
            </div>
            <div className="text-xl font-bold text-slate-900">{value}</div>
            <div className="text-xs text-slate-400 mt-0.5">{label}</div>
          </div>
        ))}
      </div>

      {/* Tabs */}
      <div className="flex gap-1 mb-6 bg-slate-100 p-1 rounded-xl w-fit">
        {["Anträge", "Kalender", "Team-Übersicht"].map((tab, i) => (
          <button
            key={tab}
            className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
              i === 0 ? "bg-white text-slate-900 shadow-sm" : "text-slate-500 hover:text-slate-700"
            }`}
          >
            {tab}
          </button>
        ))}
      </div>

      {/* Absences table */}
      <div className="bg-white rounded-2xl border border-slate-100 shadow-sm overflow-hidden mb-6">
        <table className="w-full">
          <thead>
            <tr className="border-b border-slate-100 bg-slate-50">
              <th className="px-5 py-3.5 text-left text-xs font-semibold text-slate-500 uppercase tracking-wider">Mitarbeiter</th>
              <th className="px-4 py-3.5 text-left text-xs font-semibold text-slate-500 uppercase tracking-wider">Typ</th>
              <th className="px-4 py-3.5 text-left text-xs font-semibold text-slate-500 uppercase tracking-wider">Von</th>
              <th className="px-4 py-3.5 text-left text-xs font-semibold text-slate-500 uppercase tracking-wider">Bis</th>
              <th className="px-4 py-3.5 text-left text-xs font-semibold text-slate-500 uppercase tracking-wider">Tage</th>
              <th className="px-4 py-3.5 text-left text-xs font-semibold text-slate-500 uppercase tracking-wider">Status</th>
              <th className="px-4 py-3.5 text-left text-xs font-semibold text-slate-500 uppercase tracking-wider">Aktionen</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-50">
            {absences.map((item) => (
              <tr key={item.id} className="hover:bg-slate-50/50 transition-colors">
                <td className="px-5 py-4">
                  <div className="flex items-center gap-3">
                    <div className={`w-8 h-8 rounded-full ${item.avatar} flex items-center justify-center text-xs font-bold text-white`}>
                      {item.initials}
                    </div>
                    <span className="text-sm font-medium text-slate-800">{item.name}</span>
                  </div>
                </td>
                <td className="px-4 py-4">
                  <span className={`text-xs font-medium px-2.5 py-1 rounded-full ${typeColors[item.type] || "bg-slate-100"} text-slate-700`}>
                    {item.type}
                  </span>
                </td>
                <td className="px-4 py-4 text-sm text-slate-600">{item.from}</td>
                <td className="px-4 py-4 text-sm text-slate-600">{item.to}</td>
                <td className="px-4 py-4 text-sm text-slate-600">{item.days}</td>
                <td className="px-4 py-4">
                  <span className={`text-xs font-medium px-2.5 py-1 rounded-full ${statusConfig[item.status].className}`}>
                    {statusConfig[item.status].label}
                  </span>
                </td>
                <td className="px-4 py-4">
                  {item.status === "ausstehend" ? (
                    <div className="flex items-center gap-2">
                      <button className="p-1.5 rounded-lg bg-emerald-50 hover:bg-emerald-100 text-emerald-600 transition-colors" title="Genehmigen">
                        <Check className="w-3.5 h-3.5" />
                      </button>
                      <button className="p-1.5 rounded-lg bg-rose-50 hover:bg-rose-100 text-rose-600 transition-colors" title="Ablehnen">
                        <X className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  ) : (
                    <span className="text-xs text-slate-400">–</span>
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Mini calendar */}
      <div className="bg-white rounded-2xl border border-slate-100 shadow-sm p-5">
        <div className="flex items-center justify-between mb-4">
          <h3 className="font-semibold text-slate-900">Team-Kalender April 2024</h3>
          <div className="flex items-center gap-2">
            <button className="p-1.5 rounded-lg hover:bg-slate-100 transition-colors">
              <ChevronLeft className="w-4 h-4 text-slate-500" />
            </button>
            <span className="text-sm text-slate-600 font-medium">April 2024</span>
            <button className="p-1.5 rounded-lg hover:bg-slate-100 transition-colors">
              <ChevronRight className="w-4 h-4 text-slate-500" />
            </button>
          </div>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-xs">
            <thead>
              <tr>
                <th className="text-left py-2 pr-4 text-slate-500 font-medium w-32">Mitarbeiter</th>
                {calendarWeeks.map((cw) =>
                  cw.dates.map((d) => (
                    <th key={d} className="text-center py-2 px-1 text-slate-400 font-medium w-10">{d}</th>
                  ))
                )}
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-50">
              {["Max M.", "Anna S.", "Tom F.", "Eva K."].map((name) => (
                <tr key={name}>
                  <td className="py-2 pr-4 text-slate-600 font-medium">{name}</td>
                  {calendarWeeks.map((cw) =>
                    cw.dates.map((d, i) => {
                      const isAbsent = (name === "Tom F." && cw.week === "KW 18") ||
                        (name === "Max M." && cw.week === "KW 17") ||
                        (name === "Anna S." && cw.week === "KW 16" && i === 0);
                      return (
                        <td key={d} className="py-2 px-1 text-center">
                          <div className={`w-7 h-7 rounded mx-auto ${isAbsent ? "bg-indigo-200" : "bg-slate-50"}`} />
                        </td>
                      );
                    })
                  )}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <div className="flex gap-4 mt-4 text-xs">
          {Object.entries(typeColors).map(([label, color]) => (
            <div key={label} className="flex items-center gap-1.5">
              <div className={`w-3 h-3 rounded ${color}`} />
              <span className="text-slate-500">{label}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

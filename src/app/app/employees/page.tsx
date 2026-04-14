import Link from "next/link";
import {
  Search,
  Filter,
  Download,
  Plus,
  Mail,
  Phone,
  MoreHorizontal,
  UserCheck,
  UserX,
  ChevronLeft,
  ChevronRight as ChevronRightIcon,
} from "lucide-react";

const employees = [
  { id: "1", name: "Max Mustermann", email: "max.mustermann@acme.de", phone: "+49 170 123456", role: "Software Engineer", department: "Engineering", status: "aktiv", start: "01.03.2021", initials: "MM", avatar: "bg-indigo-500" },
  { id: "2", name: "Anna Schmidt", email: "anna.schmidt@acme.de", phone: "+49 171 234567", role: "HR Manager", department: "People & Culture", status: "krank", start: "15.07.2019", initials: "AS", avatar: "bg-rose-500" },
  { id: "3", name: "Jan Berger", email: "jan.berger@acme.de", phone: "+49 172 345678", role: "Product Manager", department: "Produkt", status: "urlaub", start: "01.09.2020", initials: "JB", avatar: "bg-amber-500" },
  { id: "4", name: "Lisa Wagner", email: "lisa.wagner@acme.de", phone: "+49 173 456789", role: "UX Designer", department: "Design", status: "elternzeit", start: "01.01.2018", initials: "LW", avatar: "bg-violet-500" },
  { id: "5", name: "Tom Fischer", email: "tom.fischer@acme.de", phone: "+49 174 567890", role: "Sales Manager", department: "Vertrieb", status: "aktiv", start: "01.06.2022", initials: "TF", avatar: "bg-emerald-500" },
  { id: "6", name: "Eva Klein", email: "eva.klein@acme.de", phone: "+49 175 678901", role: "Marketing Specialist", department: "Marketing", status: "aktiv", start: "15.02.2023", initials: "EK", avatar: "bg-sky-500" },
  { id: "7", name: "Lukas Wolf", email: "lukas.wolf@acme.de", phone: "+49 176 789012", role: "Backend Engineer", department: "Engineering", status: "aktiv", start: "01.11.2020", initials: "LW", avatar: "bg-teal-500" },
  { id: "8", name: "Mia Lorenz", email: "mia.lorenz@acme.de", phone: "+49 177 890123", role: "Data Analyst", department: "Engineering", status: "aktiv", start: "01.04.2021", initials: "ML", avatar: "bg-pink-500" },
];

const statusConfig: Record<string, { label: string; className: string }> = {
  aktiv: { label: "Aktiv", className: "bg-emerald-100 text-emerald-700" },
  krank: { label: "Krank", className: "bg-rose-100 text-rose-700" },
  urlaub: { label: "Urlaub", className: "bg-amber-100 text-amber-700" },
  elternzeit: { label: "Elternzeit", className: "bg-violet-100 text-violet-700" },
};

const departments = ["Alle", "Engineering", "People & Culture", "Produkt", "Design", "Vertrieb", "Marketing"];

export default function EmployeesPage() {
  return (
    <div className="p-8">
      {/* Header */}
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">Mitarbeiter</h1>
          <p className="text-slate-500 text-sm mt-1">142 Mitarbeiter · 138 aktiv · 4 abwesend</p>
        </div>
        <div className="flex items-center gap-3">
          <button className="flex items-center gap-2 px-4 py-2 border border-slate-200 rounded-lg text-sm text-slate-600 hover:bg-slate-50 transition-colors">
            <Download className="w-4 h-4" />
            Exportieren
          </button>
          <Link
            href="/app/employees/new"
            className="flex items-center gap-2 bg-indigo-600 hover:bg-indigo-700 text-white text-sm font-medium px-4 py-2 rounded-lg transition-colors"
          >
            <Plus className="w-4 h-4" />
            Mitarbeiter hinzufügen
          </Link>
        </div>
      </div>

      {/* Filters */}
      <div className="bg-white rounded-2xl border border-slate-100 shadow-sm mb-6">
        <div className="p-4 flex flex-wrap gap-3 items-center">
          {/* Search */}
          <div className="relative flex-1 min-w-64">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
            <input
              type="text"
              placeholder="Name, E-Mail, Abteilung suchen..."
              className="w-full pl-9 pr-4 py-2 border border-slate-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
            />
          </div>
          {/* Department filter */}
          <div className="flex gap-2 flex-wrap">
            {departments.map((dept) => (
              <button
                key={dept}
                className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-colors ${
                  dept === "Alle"
                    ? "bg-indigo-600 text-white"
                    : "border border-slate-200 text-slate-500 hover:border-indigo-300 hover:text-indigo-600"
                }`}
              >
                {dept}
              </button>
            ))}
          </div>
          <button className="flex items-center gap-2 px-3 py-2 border border-slate-200 rounded-lg text-sm text-slate-600 hover:bg-slate-50 ml-auto">
            <Filter className="w-3.5 h-3.5" />
            Filter
          </button>
        </div>
      </div>

      {/* Table */}
      <div className="bg-white rounded-2xl border border-slate-100 shadow-sm overflow-hidden">
        <table className="w-full">
          <thead>
            <tr className="border-b border-slate-100 bg-slate-50">
              <th className="px-5 py-3.5 text-left">
                <input type="checkbox" className="rounded border-slate-300" />
              </th>
              <th className="px-4 py-3.5 text-left text-xs font-semibold text-slate-500 uppercase tracking-wider">Mitarbeiter</th>
              <th className="px-4 py-3.5 text-left text-xs font-semibold text-slate-500 uppercase tracking-wider">Abteilung</th>
              <th className="px-4 py-3.5 text-left text-xs font-semibold text-slate-500 uppercase tracking-wider">Kontakt</th>
              <th className="px-4 py-3.5 text-left text-xs font-semibold text-slate-500 uppercase tracking-wider">Eintrittsdatum</th>
              <th className="px-4 py-3.5 text-left text-xs font-semibold text-slate-500 uppercase tracking-wider">Status</th>
              <th className="px-4 py-3.5" />
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-50">
            {employees.map((emp) => (
              <tr key={emp.id} className="hover:bg-slate-50/50 transition-colors">
                <td className="px-5 py-4">
                  <input type="checkbox" className="rounded border-slate-300" />
                </td>
                <td className="px-4 py-4">
                  <Link href={`/app/employees/${emp.id}`} className="flex items-center gap-3 group">
                    <div className={`w-9 h-9 rounded-full ${emp.avatar} flex items-center justify-center text-sm font-bold text-white flex-shrink-0`}>
                      {emp.initials}
                    </div>
                    <div>
                      <div className="text-sm font-semibold text-slate-900 group-hover:text-indigo-600 transition-colors">{emp.name}</div>
                      <div className="text-xs text-slate-400">{emp.role}</div>
                    </div>
                  </Link>
                </td>
                <td className="px-4 py-4">
                  <span className="text-sm text-slate-600">{emp.department}</span>
                </td>
                <td className="px-4 py-4">
                  <div className="flex flex-col gap-1">
                    <a href={`mailto:${emp.email}`} className="flex items-center gap-1.5 text-xs text-slate-500 hover:text-indigo-600">
                      <Mail className="w-3 h-3" /> {emp.email}
                    </a>
                    <a href={`tel:${emp.phone}`} className="flex items-center gap-1.5 text-xs text-slate-500 hover:text-indigo-600">
                      <Phone className="w-3 h-3" /> {emp.phone}
                    </a>
                  </div>
                </td>
                <td className="px-4 py-4">
                  <span className="text-sm text-slate-600">{emp.start}</span>
                </td>
                <td className="px-4 py-4">
                  <span className={`text-xs font-medium px-2.5 py-1 rounded-full ${statusConfig[emp.status].className}`}>
                    {statusConfig[emp.status].label}
                  </span>
                </td>
                <td className="px-4 py-4 text-right">
                  <button className="p-1.5 rounded-lg hover:bg-slate-100 text-slate-400 hover:text-slate-600 transition-colors">
                    <MoreHorizontal className="w-4 h-4" />
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>

        {/* Pagination */}
        <div className="px-5 py-4 border-t border-slate-100 flex items-center justify-between">
          <span className="text-sm text-slate-500">Zeige 8 von 142 Mitarbeitern</span>
          <div className="flex items-center gap-2">
            <button className="p-1.5 rounded-lg border border-slate-200 text-slate-400 hover:bg-slate-50 disabled:opacity-40">
              <ChevronLeft className="w-4 h-4" />
            </button>
            {[1, 2, 3, "...", 18].map((p, i) => (
              <button
                key={i}
                className={`w-8 h-8 rounded-lg text-sm font-medium transition-colors ${
                  p === 1 ? "bg-indigo-600 text-white" : "text-slate-500 hover:bg-slate-50"
                }`}
              >
                {p}
              </button>
            ))}
            <button className="p-1.5 rounded-lg border border-slate-200 text-slate-400 hover:bg-slate-50">
              <ChevronRightIcon className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

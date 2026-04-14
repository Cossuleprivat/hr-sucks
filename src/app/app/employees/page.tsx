"use client";

import { useState, useMemo } from "react";
import Link from "next/link";
import {
  Search,
  Filter,
  Download,
  Plus,
  Mail,
  Phone,
  MoreHorizontal,
  ChevronLeft,
  ChevronRight as ChevronRightIcon,
} from "lucide-react";
import { useApp } from "@/contexts/AppContext";
import type { Department } from "@/lib/types";
import { formatDate } from "@/lib/initialData";

const statusConfig: Record<string, { label: string; className: string }> = {
  aktiv: { label: "Aktiv", className: "bg-emerald-100 text-emerald-700" },
  krank: { label: "Krank", className: "bg-rose-100 text-rose-700" },
  urlaub: { label: "Urlaub", className: "bg-amber-100 text-amber-700" },
  elternzeit: { label: "Elternzeit", className: "bg-violet-100 text-violet-700" },
  inaktiv: { label: "Inaktiv", className: "bg-slate-100 text-slate-500" },
};

const DEPARTMENTS: Array<"Alle" | Department> = [
  "Alle",
  "Engineering",
  "People & Culture",
  "Produkt",
  "Design",
  "Vertrieb",
  "Marketing",
  "Finance",
];

const PAGE_SIZE = 10;

export default function EmployeesPage() {
  const { employees } = useApp();
  const [search, setSearch] = useState("");
  const [activeDept, setActiveDept] = useState<"Alle" | Department>("Alle");
  const [page, setPage] = useState(1);

  const filtered = useMemo(() => {
    const q = search.toLowerCase();
    return employees.filter((emp) => {
      const matchesDept = activeDept === "Alle" || emp.department === activeDept;
      const matchesSearch =
        !q ||
        `${emp.firstName} ${emp.lastName}`.toLowerCase().includes(q) ||
        emp.email.toLowerCase().includes(q) ||
        emp.role.toLowerCase().includes(q) ||
        emp.department.toLowerCase().includes(q);
      return matchesDept && matchesSearch;
    });
  }, [employees, search, activeDept]);

  const totalPages = Math.max(1, Math.ceil(filtered.length / PAGE_SIZE));
  const currentPage = Math.min(page, totalPages);
  const paginated = filtered.slice(
    (currentPage - 1) * PAGE_SIZE,
    currentPage * PAGE_SIZE
  );

  function handleDeptClick(dept: "Alle" | Department) {
    setActiveDept(dept);
    setPage(1);
  }

  function handleSearch(val: string) {
    setSearch(val);
    setPage(1);
  }

  const activeCount = employees.filter((e) => e.status === "aktiv").length;
  const absentCount = employees.filter(
    (e) => e.status !== "aktiv" && e.status !== "inaktiv"
  ).length;

  return (
    <div className="p-8">
      {/* Header */}
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">Mitarbeiter</h1>
          <p className="text-slate-500 text-sm mt-1">
            {employees.length} Mitarbeiter · {activeCount} aktiv · {absentCount} abwesend
          </p>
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
          <div className="relative flex-1 min-w-64">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
            <input
              type="text"
              value={search}
              onChange={(e) => handleSearch(e.target.value)}
              placeholder="Name, E-Mail, Abteilung suchen..."
              className="w-full pl-9 pr-4 py-2 border border-slate-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
            />
          </div>
          <div className="flex gap-2 flex-wrap">
            {DEPARTMENTS.map((dept) => (
              <button
                key={dept}
                onClick={() => handleDeptClick(dept)}
                className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-colors ${
                  activeDept === dept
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
        {paginated.length === 0 ? (
          <div className="py-16 text-center text-slate-400 text-sm">
            Keine Mitarbeiter gefunden.
          </div>
        ) : (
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
              {paginated.map((emp) => (
                <tr key={emp.id} className="hover:bg-slate-50/50 transition-colors">
                  <td className="px-5 py-4">
                    <input type="checkbox" className="rounded border-slate-300" />
                  </td>
                  <td className="px-4 py-4">
                    <Link href={`/app/employees/${emp.id}`} className="flex items-center gap-3 group">
                      <div className={`w-9 h-9 rounded-full ${emp.avatarColor} flex items-center justify-center text-sm font-bold text-white flex-shrink-0`}>
                        {emp.initials}
                      </div>
                      <div>
                        <div className="text-sm font-semibold text-slate-900 group-hover:text-indigo-600 transition-colors">
                          {emp.firstName} {emp.lastName}
                        </div>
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
                    <span className="text-sm text-slate-600">{formatDate(emp.startDate)}</span>
                  </td>
                  <td className="px-4 py-4">
                    <span className={`text-xs font-medium px-2.5 py-1 rounded-full ${statusConfig[emp.status]?.className ?? ""}`}>
                      {statusConfig[emp.status]?.label ?? emp.status}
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
        )}

        {/* Pagination */}
        <div className="px-5 py-4 border-t border-slate-100 flex items-center justify-between">
          <span className="text-sm text-slate-500">
            Zeige {paginated.length} von {filtered.length} Mitarbeitern
          </span>
          <div className="flex items-center gap-2">
            <button
              onClick={() => setPage((p) => Math.max(1, p - 1))}
              disabled={currentPage === 1}
              className="p-1.5 rounded-lg border border-slate-200 text-slate-400 hover:bg-slate-50 disabled:opacity-40"
            >
              <ChevronLeft className="w-4 h-4" />
            </button>
            {Array.from({ length: totalPages }, (_, i) => i + 1).map((p) => (
              <button
                key={p}
                onClick={() => setPage(p)}
                className={`w-8 h-8 rounded-lg text-sm font-medium transition-colors ${
                  p === currentPage
                    ? "bg-indigo-600 text-white"
                    : "text-slate-500 hover:bg-slate-50"
                }`}
              >
                {p}
              </button>
            ))}
            <button
              onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
              disabled={currentPage === totalPages}
              className="p-1.5 rounded-lg border border-slate-200 text-slate-400 hover:bg-slate-50 disabled:opacity-40"
            >
              <ChevronRightIcon className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

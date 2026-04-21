"use client";

import { useState, useMemo } from "react";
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
import { useApp } from "@/contexts/AppContext";
import type { AbsenceType, AbsenceStatus } from "@/lib/types";

const calendarWeeks = [
  { week: "KW 15", dates: ["08.04", "09.04", "10.04", "11.04", "12.04"] },
  { week: "KW 16", dates: ["15.04", "16.04", "17.04", "18.04", "19.04"] },
  { week: "KW 17", dates: ["22.04", "23.04", "24.04", "25.04", "26.04"] },
  { week: "KW 18", dates: ["29.04", "30.04", "01.05", "02.05", "03.05"] },
];

const statusConfig: Record<AbsenceStatus, { label: string; className: string }> = {
  ausstehend: { label: "Ausstehend", className: "bg-amber-100 text-amber-700" },
  aktiv: { label: "Aktiv", className: "bg-blue-100 text-blue-700" },
  genehmigt: { label: "Genehmigt", className: "bg-emerald-100 text-emerald-700" },
  abgelehnt: { label: "Abgelehnt", className: "bg-rose-100 text-rose-700" },
};

const typeColors: Record<string, string> = {
  Urlaub: "bg-indigo-200",
  Krank: "bg-rose-200",
  Elternzeit: "bg-violet-200",
  Sonderurlaub: "bg-amber-200",
  Homeoffice: "bg-sky-200",
};

const ABSENCE_TYPES: AbsenceType[] = ["Urlaub", "Krank", "Elternzeit", "Sonderurlaub", "Homeoffice"];

export default function AbsencesPage() {
  const { absences, updateAbsenceStatus, addAbsence, employees } = useApp();
  const [activeTab, setActiveTab] = useState(0);
  const [showModal, setShowModal] = useState(false);
  const [filterStatus, setFilterStatus] = useState<"alle" | AbsenceStatus>("alle");

  // New absence form state
  const [form, setForm] = useState({
    employeeId: "",
    type: "Urlaub" as AbsenceType,
    from: "",
    to: "",
    days: "",
  });

  const filtered = useMemo(() => {
    if (filterStatus === "alle") return absences;
    return absences.filter((a) => a.status === filterStatus);
  }, [absences, filterStatus]);

  const pendingCount = absences.filter((a) => a.status === "ausstehend").length;
  const todayAbsentCount = absences.filter(
    (a) => a.status === "aktiv" || a.status === "ausstehend"
  ).length;

  async function handleAddAbsence(e: React.FormEvent) {
    e.preventDefault();
    const emp = employees.find((em) => em.id === form.employeeId);
    if (!emp || !form.from) return;
    await addAbsence({
      employeeId: emp.id,
      employeeName: `${emp.firstName} ${emp.lastName}`,
      type: form.type,
      from: form.from,
      to: form.to || "–",
      days: form.days ? Number(form.days) : 1,
      status: "ausstehend",
      avatarColor: emp.avatarColor,
      initials: emp.initials,
    });
    setShowModal(false);
    setForm({ employeeId: "", type: "Urlaub", from: "", to: "", days: "" });
  }

  return (
    <div className="p-8">
      {/* Header */}
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">Abwesenheiten</h1>
          <p className="text-slate-500 text-sm mt-1">
            {filtered.length} Einträge · {pendingCount} ausstehend
          </p>
        </div>
        <div className="flex items-center gap-3">
          <select
            value={filterStatus}
            onChange={(e) => setFilterStatus(e.target.value as "alle" | AbsenceStatus)}
            className="flex items-center gap-2 px-3 py-2 border border-slate-200 rounded-lg text-sm text-slate-600 bg-white focus:outline-none"
          >
            <option value="alle">Alle Status</option>
            <option value="ausstehend">Ausstehend</option>
            <option value="genehmigt">Genehmigt</option>
            <option value="aktiv">Aktiv</option>
            <option value="abgelehnt">Abgelehnt</option>
          </select>
          <button
            onClick={() => setShowModal(true)}
            className="flex items-center gap-2 bg-indigo-600 hover:bg-indigo-700 text-white text-sm font-medium px-4 py-2 rounded-lg transition-colors"
          >
            <Plus className="w-4 h-4" />
            Abwesenheit eintragen
          </button>
        </div>
      </div>

      {/* Summary cards */}
      <div className="grid grid-cols-4 gap-4 mb-6">
        {[
          { label: "Resturlaub Ø", value: "14,2 Tage", icon: CalendarDays, color: "bg-indigo-50 text-indigo-600" },
          { label: "Ausstehende Anträge", value: String(pendingCount), icon: Clock, color: "bg-amber-50 text-amber-600" },
          { label: "Heute abwesend", value: String(todayAbsentCount), icon: CalendarDays, color: "bg-rose-50 text-rose-600" },
          { label: "Abwesenheitsquote", value: "16,9%", icon: CalendarDays, color: "bg-violet-50 text-violet-600" },
        ].map(({ label, value, icon: Icon, color }) => (
          <div key={label} className="bg-white rounded-2xl border border-slate-100 shadow-sm p-5">
            <div className={`w-9 h-9 rounded-xl ${color} flex items-center justify-center mb-3`}>
              <Icon className="w-4 h-4" />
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
            onClick={() => setActiveTab(i)}
            className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
              activeTab === i
                ? "bg-white text-slate-900 shadow-sm"
                : "text-slate-500 hover:text-slate-700"
            }`}
          >
            {tab}
          </button>
        ))}
      </div>

      {activeTab === 0 && (
        <>
          {/* Absences table */}
          <div className="bg-white rounded-2xl border border-slate-100 shadow-sm overflow-hidden mb-6">
            {filtered.length === 0 ? (
              <div className="py-12 text-center text-slate-400 text-sm">
                Keine Abwesenheiten gefunden.
              </div>
            ) : (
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
                  {filtered.map((item) => (
                    <tr key={item.id} className="hover:bg-slate-50/50 transition-colors">
                      <td className="px-5 py-4">
                        <div className="flex items-center gap-3">
                          <div className={`w-8 h-8 rounded-full ${item.avatarColor} flex items-center justify-center text-xs font-bold text-white`}>
                            {item.initials}
                          </div>
                          <span className="text-sm font-medium text-slate-800">{item.employeeName}</span>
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
                            <button
                              onClick={() => updateAbsenceStatus(item.id, "genehmigt")}
                              className="p-1.5 rounded-lg bg-emerald-50 hover:bg-emerald-100 text-emerald-600 transition-colors"
                              title="Genehmigen"
                            >
                              <Check className="w-3.5 h-3.5" />
                            </button>
                            <button
                              onClick={() => updateAbsenceStatus(item.id, "abgelehnt")}
                              className="p-1.5 rounded-lg bg-rose-50 hover:bg-rose-100 text-rose-600 transition-colors"
                              title="Ablehnen"
                            >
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
            )}
          </div>
        </>
      )}

      {activeTab === 1 && (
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
                {absences.slice(0, 5).map((abs) => (
                  <tr key={abs.id}>
                    <td className="py-2 pr-4 text-slate-600 font-medium">{abs.employeeName.split(" ")[0]} {abs.employeeName.split(" ")[1]?.charAt(0)}.</td>
                    {calendarWeeks.map((cw) =>
                      cw.dates.map((d, i) => {
                        const isAbsent = Math.random() > 0.7;
                        return (
                          <td key={d} className="py-2 px-1 text-center">
                            <div className={`w-7 h-7 rounded mx-auto ${isAbsent ? typeColors[abs.type] || "bg-slate-200" : "bg-slate-50"}`} />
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
      )}

      {activeTab === 2 && (
        <div className="bg-white rounded-2xl border border-slate-100 shadow-sm p-5">
          <h3 className="font-semibold text-slate-900 mb-4">Team-Übersicht</h3>
          <div className="space-y-3">
            {absences.map((abs) => (
              <div key={abs.id} className="flex items-center gap-4 p-3 rounded-xl border border-slate-100 hover:bg-slate-50">
                <div className={`w-9 h-9 rounded-full ${abs.avatarColor} flex items-center justify-center text-sm font-bold text-white flex-shrink-0`}>
                  {abs.initials}
                </div>
                <div className="flex-1">
                  <div className="text-sm font-medium text-slate-800">{abs.employeeName}</div>
                  <div className="text-xs text-slate-400">{abs.type} · {abs.from}{abs.to !== "–" ? ` – ${abs.to}` : ""}</div>
                </div>
                <span className={`text-xs font-medium px-2.5 py-1 rounded-full ${statusConfig[abs.status].className}`}>
                  {statusConfig[abs.status].label}
                </span>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Add absence modal */}
      {showModal && (
        <div className="fixed inset-0 bg-black/40 backdrop-blur-sm flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-2xl shadow-2xl w-full max-w-md">
            <div className="flex items-center justify-between p-6 border-b border-slate-100">
              <h2 className="font-semibold text-slate-900 text-lg">Abwesenheit eintragen</h2>
              <button
                onClick={() => setShowModal(false)}
                className="p-1.5 rounded-lg hover:bg-slate-100 text-slate-400"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
            <form onSubmit={handleAddAbsence} className="p-6 space-y-4">
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1.5">Mitarbeiter *</label>
                <select
                  value={form.employeeId}
                  onChange={(e) => setForm((f) => ({ ...f, employeeId: e.target.value }))}
                  required
                  className="w-full px-3 py-2.5 border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500 text-slate-700"
                >
                  <option value="">Bitte wählen</option>
                  {employees.map((emp) => (
                    <option key={emp.id} value={emp.id}>
                      {emp.firstName} {emp.lastName}
                    </option>
                  ))}
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1.5">Art der Abwesenheit *</label>
                <select
                  value={form.type}
                  onChange={(e) => setForm((f) => ({ ...f, type: e.target.value as AbsenceType }))}
                  className="w-full px-3 py-2.5 border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500 text-slate-700"
                >
                  {ABSENCE_TYPES.map((t) => (
                    <option key={t}>{t}</option>
                  ))}
                </select>
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-1.5">Von *</label>
                  <input
                    type="date"
                    value={form.from}
                    onChange={(e) => setForm((f) => ({ ...f, from: e.target.value }))}
                    required
                    className="w-full px-3 py-2.5 border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-1.5">Bis</label>
                  <input
                    type="date"
                    value={form.to}
                    onChange={(e) => setForm((f) => ({ ...f, to: e.target.value }))}
                    className="w-full px-3 py-2.5 border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500"
                  />
                </div>
              </div>
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1.5">Anzahl Tage</label>
                <input
                  type="number"
                  value={form.days}
                  onChange={(e) => setForm((f) => ({ ...f, days: e.target.value }))}
                  min={1}
                  placeholder="z.B. 5"
                  className="w-full px-3 py-2.5 border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500"
                />
              </div>
              <div className="flex items-center justify-between pt-2">
                <button
                  type="button"
                  onClick={() => setShowModal(false)}
                  className="px-4 py-2.5 border border-slate-200 rounded-xl text-sm text-slate-600 hover:bg-slate-50"
                >
                  Abbrechen
                </button>
                <button
                  type="submit"
                  className="flex items-center gap-2 bg-indigo-600 hover:bg-indigo-700 text-white text-sm font-medium px-5 py-2.5 rounded-xl transition-colors"
                >
                  <Plus className="w-4 h-4" />
                  Eintragen
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}

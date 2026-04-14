"use client";

import { useState } from "react";
import {
  Play,
  Square,
  Plus,
  Download,
  ChevronLeft,
  ChevronRight,
  Clock,
  TrendingUp,
  AlertCircle,
  CheckCircle,
} from "lucide-react";

const weekEntries = [
  { day: "Montag, 08.04.", start: "08:45", end: "17:30", break: "45 min", total: "8:00", project: "Produkt-Entwicklung", status: "ok" },
  { day: "Dienstag, 09.04.", start: "09:00", end: "18:15", break: "45 min", total: "8:30", project: "Kundenprojekt Alpha", status: "overtime" },
  { day: "Mittwoch, 10.04.", start: "08:30", end: "17:00", break: "60 min", total: "7:30", project: "Produkt-Entwicklung", status: "under" },
  { day: "Donnerstag, 11.04.", start: "09:15", end: "18:00", break: "45 min", total: "8:00", project: "Meetings & Review", status: "ok" },
  { day: "Freitag, 12.04.", start: "08:00", end: "16:00", break: "30 min", total: "7:30", project: "Produkt-Entwicklung", status: "under" },
];

const teamOverview = [
  { name: "Max M.", hours: "39:30", status: "ok", avatar: "bg-indigo-500" },
  { name: "Anna S.", hours: "–", status: "absent", avatar: "bg-rose-500" },
  { name: "Jan B.", hours: "40:15", status: "overtime", avatar: "bg-amber-500" },
  { name: "Tom F.", hours: "38:45", status: "under", avatar: "bg-emerald-500" },
  { name: "Eva K.", hours: "40:00", status: "ok", avatar: "bg-sky-500" },
];

const statusIcons = {
  ok: <CheckCircle className="w-4 h-4 text-emerald-500" />,
  overtime: <TrendingUp className="w-4 h-4 text-amber-500" />,
  under: <AlertCircle className="w-4 h-4 text-rose-500" />,
  absent: <Clock className="w-4 h-4 text-slate-300" />,
};

export default function TimeTrackingPage() {
  const [isRunning, setIsRunning] = useState(false);
  const [currentTime] = useState("02:34:17");

  return (
    <div className="p-8">
      {/* Header */}
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">Zeiterfassung</h1>
          <p className="text-slate-500 text-sm mt-1">Woche 14.04. – 19.04.2024</p>
        </div>
        <div className="flex items-center gap-3">
          <button className="flex items-center gap-2 px-4 py-2 border border-slate-200 rounded-lg text-sm text-slate-600 hover:bg-slate-50 transition-colors">
            <Download className="w-4 h-4" />
            Stundenzettel exportieren
          </button>
          <button className="flex items-center gap-2 bg-indigo-600 hover:bg-indigo-700 text-white text-sm font-medium px-4 py-2 rounded-lg transition-colors">
            <Plus className="w-4 h-4" />
            Eintrag hinzufügen
          </button>
        </div>
      </div>

      <div className="grid grid-cols-3 gap-6">
        {/* Main content */}
        <div className="col-span-2 space-y-5">
          {/* Timer widget */}
          <div className="bg-white rounded-2xl border border-slate-100 shadow-sm p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-slate-500 mb-1">Heutiger Arbeitstag</p>
                <div className="text-5xl font-black text-slate-900 tabular-nums">
                  {isRunning ? currentTime : "00:00:00"}
                </div>
                {isRunning && (
                  <p className="text-sm text-emerald-500 mt-1 flex items-center gap-1">
                    <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse inline-block" />
                    Läuft seit 08:45 Uhr
                  </p>
                )}
              </div>
              <div className="flex flex-col items-end gap-3">
                <button
                  onClick={() => setIsRunning(!isRunning)}
                  className={`w-16 h-16 rounded-full flex items-center justify-center transition-all shadow-lg ${
                    isRunning
                      ? "bg-rose-500 hover:bg-rose-600 shadow-rose-200"
                      : "bg-emerald-500 hover:bg-emerald-600 shadow-emerald-200"
                  }`}
                >
                  {isRunning ? <Square className="w-6 h-6 text-white fill-white" /> : <Play className="w-6 h-6 text-white fill-white ml-1" />}
                </button>
                <span className="text-xs text-slate-400">{isRunning ? "Stoppen" : "Starten"}</span>
              </div>
            </div>
            {isRunning && (
              <div className="mt-4 pt-4 border-t border-slate-100">
                <div className="flex items-center gap-3">
                  <select className="flex-1 px-3 py-2 border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500 text-slate-700">
                    <option>Produkt-Entwicklung</option>
                    <option>Kundenprojekt Alpha</option>
                    <option>Meetings & Review</option>
                    <option>Intern</option>
                  </select>
                  <input
                    type="text"
                    placeholder="Notiz hinzufügen..."
                    className="flex-1 px-3 py-2 border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500"
                  />
                </div>
              </div>
            )}
          </div>

          {/* Week navigation + table */}
          <div className="bg-white rounded-2xl border border-slate-100 shadow-sm overflow-hidden">
            <div className="flex items-center justify-between px-5 py-4 border-b border-slate-100">
              <button className="p-1.5 rounded-lg hover:bg-slate-100 transition-colors">
                <ChevronLeft className="w-4 h-4 text-slate-500" />
              </button>
              <span className="text-sm font-semibold text-slate-900">KW 15 · 08. – 12. April 2024</span>
              <button className="p-1.5 rounded-lg hover:bg-slate-100 transition-colors">
                <ChevronRight className="w-4 h-4 text-slate-500" />
              </button>
            </div>
            <table className="w-full">
              <thead>
                <tr className="bg-slate-50 border-b border-slate-100">
                  <th className="px-5 py-3 text-left text-xs font-semibold text-slate-500 uppercase tracking-wider">Tag</th>
                  <th className="px-4 py-3 text-left text-xs font-semibold text-slate-500 uppercase tracking-wider">Beginn</th>
                  <th className="px-4 py-3 text-left text-xs font-semibold text-slate-500 uppercase tracking-wider">Ende</th>
                  <th className="px-4 py-3 text-left text-xs font-semibold text-slate-500 uppercase tracking-wider">Pause</th>
                  <th className="px-4 py-3 text-left text-xs font-semibold text-slate-500 uppercase tracking-wider">Gesamt</th>
                  <th className="px-4 py-3 text-left text-xs font-semibold text-slate-500 uppercase tracking-wider">Projekt</th>
                  <th className="px-4 py-3" />
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-50">
                {weekEntries.map((entry) => (
                  <tr key={entry.day} className="hover:bg-slate-50/50">
                    <td className="px-5 py-3.5 text-sm text-slate-700 font-medium">{entry.day}</td>
                    <td className="px-4 py-3.5 text-sm text-slate-600">{entry.start}</td>
                    <td className="px-4 py-3.5 text-sm text-slate-600">{entry.end}</td>
                    <td className="px-4 py-3.5 text-sm text-slate-600">{entry.break}</td>
                    <td className="px-4 py-3.5">
                      <span className={`text-sm font-semibold ${
                        entry.status === "overtime" ? "text-amber-600" :
                        entry.status === "under" ? "text-rose-600" : "text-emerald-600"
                      }`}>{entry.total}</span>
                    </td>
                    <td className="px-4 py-3.5 text-sm text-slate-500">{entry.project}</td>
                    <td className="px-4 py-3.5">
                      <button className="text-xs text-indigo-600 hover:underline">Bearbeiten</button>
                    </td>
                  </tr>
                ))}
              </tbody>
              <tfoot>
                <tr className="bg-slate-50 border-t border-slate-200">
                  <td colSpan={4} className="px-5 py-3.5 text-sm font-semibold text-slate-700">Wochensumme</td>
                  <td className="px-4 py-3.5 text-sm font-black text-indigo-600">39:30</td>
                  <td colSpan={2} />
                </tr>
              </tfoot>
            </table>
          </div>

          {/* Monthly chart placeholder */}
          <div className="bg-white rounded-2xl border border-slate-100 shadow-sm p-5">
            <h3 className="font-semibold text-slate-900 mb-4">Monatsverlauf April 2024</h3>
            <div className="flex items-end gap-2 h-32">
              {[8, 8.5, 7.5, 8, 7.5, 0, 0, 7, 9, 8, 8.5, 7, 0, 0, 8, 8, 7.5, 8.5, 7].map((h, i) => (
                <div key={i} className="flex-1 flex flex-col items-center gap-1">
                  <div
                    className={`w-full rounded-sm ${h === 0 ? "bg-slate-100" : h > 8 ? "bg-amber-400" : "bg-indigo-400"}`}
                    style={{ height: `${(h / 10) * 100}%` }}
                  />
                  {i % 7 === 0 && <span className="text-[9px] text-slate-400">{i + 1}.</span>}
                </div>
              ))}
            </div>
            <div className="flex gap-4 mt-3 text-xs">
              <div className="flex items-center gap-1.5"><div className="w-3 h-3 rounded-sm bg-indigo-400" /><span className="text-slate-500">Normal</span></div>
              <div className="flex items-center gap-1.5"><div className="w-3 h-3 rounded-sm bg-amber-400" /><span className="text-slate-500">Überstunden</span></div>
              <div className="flex items-center gap-1.5"><div className="w-3 h-3 rounded-sm bg-slate-100" /><span className="text-slate-500">Wochenende / Frei</span></div>
            </div>
          </div>
        </div>

        {/* Right sidebar */}
        <div className="space-y-5">
          {/* Weekly stats */}
          <div className="bg-white rounded-2xl border border-slate-100 shadow-sm p-5">
            <h3 className="font-semibold text-slate-900 mb-4">Diese Woche</h3>
            <div className="space-y-3">
              {[
                { label: "Geleistete Stunden", value: "39:30", color: "text-indigo-600" },
                { label: "Sollstunden", value: "40:00", color: "text-slate-600" },
                { label: "Überstunden gesamt", value: "+8:30", color: "text-amber-600" },
                { label: "Urlaubsrestkonto", value: "18 Tage", color: "text-emerald-600" },
              ].map(({ label, value, color }) => (
                <div key={label} className="flex items-center justify-between py-2 border-b border-slate-50 last:border-0">
                  <span className="text-sm text-slate-500">{label}</span>
                  <span className={`text-sm font-bold ${color}`}>{value}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Team this week */}
          <div className="bg-white rounded-2xl border border-slate-100 shadow-sm p-5">
            <h3 className="font-semibold text-slate-900 mb-4">Team diese Woche</h3>
            <div className="space-y-3">
              {teamOverview.map((member) => (
                <div key={member.name} className="flex items-center gap-3">
                  <div className={`w-8 h-8 rounded-full ${member.avatar} flex items-center justify-center text-xs font-bold text-white`}>
                    {member.name.split(" ").map((n) => n[0]).join("")}
                  </div>
                  <div className="flex-1">
                    <div className="text-sm font-medium text-slate-800">{member.name}</div>
                    <div className="text-xs text-slate-400">{member.hours}</div>
                  </div>
                  {statusIcons[member.status as keyof typeof statusIcons]}
                </div>
              ))}
            </div>
          </div>

          {/* Approval status */}
          <div className="bg-white rounded-2xl border border-slate-100 shadow-sm p-5">
            <h3 className="font-semibold text-slate-900 mb-3">Freigabestatus</h3>
            <div className="space-y-2 text-sm">
              <div className="flex justify-between items-center text-slate-600">
                <span>KW 14 (01.–05.04.)</span>
                <span className="text-xs font-medium text-emerald-600 bg-emerald-50 px-2 py-0.5 rounded-full">Freigegeben</span>
              </div>
              <div className="flex justify-between items-center text-slate-600">
                <span>KW 15 (08.–12.04.)</span>
                <span className="text-xs font-medium text-amber-600 bg-amber-50 px-2 py-0.5 rounded-full">Ausstehend</span>
              </div>
            </div>
            <button className="mt-4 w-full py-2 bg-indigo-600 hover:bg-indigo-700 text-white text-sm font-medium rounded-xl transition-colors">
              Zur Freigabe einreichen
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

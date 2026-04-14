import {
  Download,
  Send,
  Eye,
  ChevronLeft,
  ChevronRight,
  Banknote,
  Users,
  CheckCircle,
  AlertCircle,
  TrendingUp,
} from "lucide-react";

const payrollRuns = [
  { month: "März 2024", employees: 142, total: "1.248.400 €", status: "abgeschlossen", date: "28.03.2024" },
  { month: "Februar 2024", employees: 140, total: "1.230.000 €", status: "abgeschlossen", date: "29.02.2024" },
  { month: "Januar 2024", employees: 139, total: "1.221.850 €", status: "abgeschlossen", date: "31.01.2024" },
  { month: "Dezember 2023", employees: 138, total: "1.310.200 €", status: "abgeschlossen", date: "22.12.2023" },
];

const currentPayroll = [
  { id: "1", name: "Max Mustermann", department: "Engineering", gross: "6.000 €", net: "3.810 €", tax: "1.620 €", social: "570 €", status: "bereit", avatar: "bg-indigo-500", initials: "MM" },
  { id: "2", name: "Anna Schmidt", department: "People & Culture", gross: "5.200 €", net: "3.355 €", tax: "1.365 €", social: "480 €", status: "bereit", avatar: "bg-rose-500", initials: "AS" },
  { id: "3", name: "Jan Berger", department: "Produkt", gross: "7.500 €", net: "4.650 €", tax: "2.100 €", social: "750 €", status: "prüfung", avatar: "bg-amber-500", initials: "JB" },
  { id: "4", name: "Lisa Wagner", department: "Design", gross: "5.800 €", net: "3.712 €", tax: "1.488 €", social: "600 €", status: "bereit", avatar: "bg-violet-500", initials: "LW" },
  { id: "5", name: "Tom Fischer", department: "Vertrieb", gross: "5.500 €", net: "3.520 €", tax: "1.400 €", social: "580 €", status: "bereit", avatar: "bg-emerald-500", initials: "TF" },
  { id: "6", name: "Eva Klein", department: "Marketing", gross: "4.800 €", net: "3.120 €", tax: "1.200 €", social: "480 €", status: "fehler", avatar: "bg-sky-500", initials: "EK" },
];

const statusConfig: Record<string, { label: string; className: string; icon: React.ReactNode }> = {
  bereit: { label: "Bereit", className: "bg-emerald-100 text-emerald-700", icon: <CheckCircle className="w-3.5 h-3.5" /> },
  prüfung: { label: "In Prüfung", className: "bg-amber-100 text-amber-700", icon: <AlertCircle className="w-3.5 h-3.5" /> },
  fehler: { label: "Fehler", className: "bg-rose-100 text-rose-700", icon: <AlertCircle className="w-3.5 h-3.5" /> },
  abgeschlossen: { label: "Abgeschlossen", className: "bg-slate-100 text-slate-600", icon: <CheckCircle className="w-3.5 h-3.5" /> },
};

export default function PayrollPage() {
  return (
    <div className="p-8">
      {/* Header */}
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">Lohnabrechnung</h1>
          <p className="text-slate-500 text-sm mt-1">April 2024 · Lauf noch nicht gestartet</p>
        </div>
        <div className="flex items-center gap-3">
          <button className="flex items-center gap-2 px-4 py-2 border border-slate-200 rounded-lg text-sm text-slate-600 hover:bg-slate-50 transition-colors">
            <Download className="w-4 h-4" />
            DATEV-Export
          </button>
          <button className="flex items-center gap-2 bg-indigo-600 hover:bg-indigo-700 text-white text-sm font-medium px-4 py-2 rounded-lg transition-colors">
            <Send className="w-4 h-4" />
            Abrechnungslauf starten
          </button>
        </div>
      </div>

      {/* KPI cards */}
      <div className="grid grid-cols-4 gap-4 mb-6">
        {[
          { label: "Bruttogehalt gesamt", value: "1.248.400 €", icon: Banknote, color: "bg-indigo-50 text-indigo-600", change: "+1,5%" },
          { label: "Mitarbeiter in Abrechnung", value: "142", icon: Users, color: "bg-emerald-50 text-emerald-600", change: "+3" },
          { label: "Ø Gehalt brutto", value: "5.820 €", icon: TrendingUp, color: "bg-amber-50 text-amber-600", change: "+2,1%" },
          { label: "Offene Korrekturen", value: "2", icon: AlertCircle, color: "bg-rose-50 text-rose-600", change: "prüfen" },
        ].map(({ label, value, icon: Icon, color, change }) => (
          <div key={label} className="bg-white rounded-2xl border border-slate-100 shadow-sm p-5">
            <div className="flex items-center justify-between mb-3">
              <div className={`w-9 h-9 rounded-xl ${color} flex items-center justify-center`}>
                <Icon className="w-4.5 h-4.5" />
              </div>
              <span className="text-xs text-slate-400 font-medium">{change}</span>
            </div>
            <div className="text-xl font-bold text-slate-900">{value}</div>
            <div className="text-xs text-slate-400 mt-0.5">{label}</div>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-3 gap-6">
        {/* Current payroll table */}
        <div className="col-span-2">
          <div className="bg-white rounded-2xl border border-slate-100 shadow-sm overflow-hidden">
            <div className="flex items-center justify-between px-5 py-4 border-b border-slate-100">
              <h2 className="font-semibold text-slate-900">April 2024 – Vorschau</h2>
              <div className="flex items-center gap-2">
                <button className="p-1.5 rounded-lg hover:bg-slate-100"><ChevronLeft className="w-4 h-4 text-slate-500" /></button>
                <span className="text-sm text-slate-600">April 2024</span>
                <button className="p-1.5 rounded-lg hover:bg-slate-100"><ChevronRight className="w-4 h-4 text-slate-500" /></button>
              </div>
            </div>
            <table className="w-full">
              <thead>
                <tr className="bg-slate-50 border-b border-slate-100">
                  <th className="px-5 py-3 text-left text-xs font-semibold text-slate-500 uppercase tracking-wider">Mitarbeiter</th>
                  <th className="px-4 py-3 text-right text-xs font-semibold text-slate-500 uppercase tracking-wider">Brutto</th>
                  <th className="px-4 py-3 text-right text-xs font-semibold text-slate-500 uppercase tracking-wider">Steuern</th>
                  <th className="px-4 py-3 text-right text-xs font-semibold text-slate-500 uppercase tracking-wider">SV-Beiträge</th>
                  <th className="px-4 py-3 text-right text-xs font-semibold text-slate-500 uppercase tracking-wider">Netto</th>
                  <th className="px-4 py-3 text-left text-xs font-semibold text-slate-500 uppercase tracking-wider">Status</th>
                  <th className="px-4 py-3" />
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-50">
                {currentPayroll.map((emp) => (
                  <tr key={emp.id} className="hover:bg-slate-50/50 transition-colors">
                    <td className="px-5 py-3.5">
                      <div className="flex items-center gap-3">
                        <div className={`w-8 h-8 rounded-full ${emp.avatar} flex items-center justify-center text-xs font-bold text-white`}>
                          {emp.initials}
                        </div>
                        <div>
                          <div className="text-sm font-medium text-slate-800">{emp.name}</div>
                          <div className="text-xs text-slate-400">{emp.department}</div>
                        </div>
                      </div>
                    </td>
                    <td className="px-4 py-3.5 text-sm text-right font-medium text-slate-900">{emp.gross}</td>
                    <td className="px-4 py-3.5 text-sm text-right text-slate-500">{emp.tax}</td>
                    <td className="px-4 py-3.5 text-sm text-right text-slate-500">{emp.social}</td>
                    <td className="px-4 py-3.5 text-sm text-right font-bold text-emerald-600">{emp.net}</td>
                    <td className="px-4 py-3.5">
                      <span className={`inline-flex items-center gap-1 text-xs font-medium px-2.5 py-1 rounded-full ${statusConfig[emp.status].className}`}>
                        {statusConfig[emp.status].icon}
                        {statusConfig[emp.status].label}
                      </span>
                    </td>
                    <td className="px-4 py-3.5">
                      <button className="p-1.5 rounded-lg hover:bg-slate-100 text-slate-400" title="Vorschau">
                        <Eye className="w-4 h-4" />
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
              <tfoot>
                <tr className="bg-slate-50 border-t border-slate-200">
                  <td className="px-5 py-3.5 text-sm font-semibold text-slate-700">Gesamt</td>
                  <td className="px-4 py-3.5 text-sm text-right font-bold text-slate-900">104.100 €</td>
                  <td className="px-4 py-3.5 text-sm text-right text-slate-500">27.390 €</td>
                  <td className="px-4 py-3.5 text-sm text-right text-slate-500">9.690 €</td>
                  <td className="px-4 py-3.5 text-sm text-right font-black text-emerald-600">67.020 €</td>
                  <td colSpan={2} />
                </tr>
              </tfoot>
            </table>
          </div>
        </div>

        {/* Right sidebar */}
        <div className="space-y-5">
          {/* Previous runs */}
          <div className="bg-white rounded-2xl border border-slate-100 shadow-sm p-5">
            <h3 className="font-semibold text-slate-900 mb-4">Vergangene Läufe</h3>
            <div className="space-y-3">
              {payrollRuns.map((run) => (
                <div key={run.month} className="flex items-center justify-between p-3 rounded-xl border border-slate-100 hover:bg-slate-50 transition-colors">
                  <div>
                    <div className="text-sm font-medium text-slate-800">{run.month}</div>
                    <div className="text-xs text-slate-400">{run.total} · {run.employees} MA</div>
                  </div>
                  <div className="flex items-center gap-2">
                    <button className="p-1.5 rounded-lg hover:bg-slate-200 text-slate-400" title="Download">
                      <Download className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Checklist */}
          <div className="bg-white rounded-2xl border border-slate-100 shadow-sm p-5">
            <h3 className="font-semibold text-slate-900 mb-4">Checkliste April</h3>
            <div className="space-y-2.5">
              {[
                { label: "Stundenzettel geprüft", done: true },
                { label: "Abwesenheiten erfasst", done: true },
                { label: "Lohnarten gepflegt", done: true },
                { label: "Änderungen genehmigt", done: false },
                { label: "Bankverbindungen geprüft", done: false },
                { label: "Abrechnungslauf gestartet", done: false },
              ].map(({ label, done }) => (
                <div key={label} className="flex items-center gap-2.5">
                  <div className={`w-5 h-5 rounded-full flex items-center justify-center flex-shrink-0 ${done ? "bg-emerald-500" : "bg-slate-200"}`}>
                    {done && <CheckCircle className="w-3 h-3 text-white" />}
                  </div>
                  <span className={`text-sm ${done ? "text-slate-400 line-through" : "text-slate-700"}`}>{label}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

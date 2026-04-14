import Link from "next/link";
import {
  ArrowLeft,
  Mail,
  Phone,
  MapPin,
  Calendar,
  Building2,
  Pencil,
  FileText,
  Clock,
  CalendarOff,
  Banknote,
  MoreHorizontal,
} from "lucide-react";

const employee = {
  id: "1",
  name: "Max Mustermann",
  role: "Software Engineer",
  department: "Engineering",
  email: "max.mustermann@acme.de",
  phone: "+49 170 123456",
  location: "Berlin, Deutschland",
  startDate: "01.03.2021",
  birthDate: "12.05.1990",
  manager: "Sandra Weber",
  status: "aktiv",
  contractType: "Vollzeit",
  salary: "72.000 €",
  vacation: { used: 12, total: 30 },
  overtime: "+8,5h",
  initials: "MM",
};

const timelineEvents = [
  { date: "01.03.2024", event: "Beförderung zu Senior Engineer", type: "promotion" },
  { date: "01.01.2024", event: "Gehaltserhöhung +5%", type: "salary" },
  { date: "15.09.2023", event: "Weiterbildung: AWS Certified Developer", type: "training" },
  { date: "01.03.2022", event: "Jahresgespräch abgeschlossen", type: "review" },
  { date: "01.03.2021", event: "Eingestellt als Junior Engineer", type: "hire" },
];

const typeColors: Record<string, string> = {
  promotion: "bg-indigo-500",
  salary: "bg-emerald-500",
  training: "bg-amber-500",
  review: "bg-violet-500",
  hire: "bg-slate-400",
};

const documents = [
  { name: "Arbeitsvertrag", date: "01.03.2021", type: "PDF" },
  { name: "Gehaltsabrechnung März 2024", date: "31.03.2024", type: "PDF" },
  { name: "Weiterbildungszertifikat AWS", date: "15.09.2023", type: "PDF" },
  { name: "Zeugnis vorheriger AG", date: "28.02.2021", type: "PDF" },
];

export default function EmployeeDetailPage({ params }: { params: { id: string } }) {
  return (
    <div className="p-8">
      {/* Back button + header */}
      <div className="flex items-center gap-4 mb-6">
        <Link
          href="/app/employees"
          className="p-2 rounded-lg hover:bg-slate-200 transition-colors"
        >
          <ArrowLeft className="w-4 h-4 text-slate-600" />
        </Link>
        <div className="flex-1">
          <h1 className="text-2xl font-bold text-slate-900">Mitarbeiterprofil</h1>
        </div>
        <div className="flex items-center gap-2">
          <button className="flex items-center gap-2 px-4 py-2 border border-slate-200 rounded-lg text-sm text-slate-600 hover:bg-slate-50 transition-colors">
            <Pencil className="w-4 h-4" />
            Bearbeiten
          </button>
          <button className="p-2 rounded-lg border border-slate-200 hover:bg-slate-50 transition-colors">
            <MoreHorizontal className="w-4 h-4 text-slate-600" />
          </button>
        </div>
      </div>

      <div className="grid grid-cols-3 gap-6">
        {/* Left: Profile card */}
        <div className="space-y-5">
          <div className="bg-white rounded-2xl border border-slate-100 shadow-sm p-6 text-center">
            <div className="w-20 h-20 rounded-2xl bg-indigo-500 flex items-center justify-center text-2xl font-bold text-white mx-auto mb-4">
              {employee.initials}
            </div>
            <h2 className="text-xl font-bold text-slate-900">{employee.name}</h2>
            <p className="text-slate-500 text-sm mt-1">{employee.role}</p>
            <span className="inline-block mt-3 text-xs font-medium px-3 py-1 rounded-full bg-emerald-100 text-emerald-700">
              {employee.status}
            </span>
          </div>

          <div className="bg-white rounded-2xl border border-slate-100 shadow-sm p-5 space-y-4">
            <h3 className="font-semibold text-slate-900 text-sm">Kontaktdaten</h3>
            <div className="space-y-3">
              {[
                { icon: Mail, label: employee.email },
                { icon: Phone, label: employee.phone },
                { icon: MapPin, label: employee.location },
              ].map(({ icon: Icon, label }) => (
                <div key={label} className="flex items-center gap-2.5 text-sm text-slate-600">
                  <Icon className="w-4 h-4 text-slate-400 flex-shrink-0" />
                  {label}
                </div>
              ))}
            </div>
          </div>

          <div className="bg-white rounded-2xl border border-slate-100 shadow-sm p-5 space-y-4">
            <h3 className="font-semibold text-slate-900 text-sm">Anstellungsdetails</h3>
            <div className="space-y-3 text-sm">
              {[
                { icon: Calendar, label: "Eintrittsdatum", value: employee.startDate },
                { icon: Calendar, label: "Geburtstag", value: employee.birthDate },
                { icon: Building2, label: "Abteilung", value: employee.department },
                { icon: Building2, label: "Vertragsart", value: employee.contractType },
                { icon: Building2, label: "Manager", value: employee.manager },
              ].map(({ icon: Icon, label, value }) => (
                <div key={label} className="flex items-center justify-between">
                  <div className="flex items-center gap-2 text-slate-500">
                    <Icon className="w-3.5 h-3.5" />
                    {label}
                  </div>
                  <span className="text-slate-900 font-medium">{value}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Right: Tabs content */}
        <div className="col-span-2 space-y-5">
          {/* Quick stats */}
          <div className="grid grid-cols-3 gap-4">
            {[
              { icon: CalendarOff, label: "Urlaubsstand", value: `${employee.vacation.used}/${employee.vacation.total}`, sub: "Tage genutzt", color: "text-amber-600 bg-amber-50" },
              { icon: Clock, label: "Überstunden", value: employee.overtime, sub: "diese Woche", color: "text-indigo-600 bg-indigo-50" },
              { icon: Banknote, label: "Gehalt", value: employee.salary, sub: "pro Jahr", color: "text-emerald-600 bg-emerald-50" },
            ].map(({ icon: Icon, label, value, sub, color }) => (
              <div key={label} className="bg-white rounded-2xl border border-slate-100 shadow-sm p-5">
                <div className={`w-9 h-9 rounded-xl ${color} flex items-center justify-center mb-3`}>
                  <Icon className="w-4.5 h-4.5" />
                </div>
                <div className="text-xl font-bold text-slate-900">{value}</div>
                <div className="text-xs text-slate-400 mt-0.5">{label} · {sub}</div>
              </div>
            ))}
          </div>

          {/* Timeline */}
          <div className="bg-white rounded-2xl border border-slate-100 shadow-sm p-5">
            <h3 className="font-semibold text-slate-900 mb-5">Karriere-Timeline</h3>
            <div className="space-y-4">
              {timelineEvents.map((event, i) => (
                <div key={i} className="flex items-start gap-3">
                  <div className={`w-2.5 h-2.5 rounded-full mt-1.5 flex-shrink-0 ${typeColors[event.type]}`} />
                  <div className="flex-1">
                    <div className="text-sm text-slate-800 font-medium">{event.event}</div>
                    <div className="text-xs text-slate-400 mt-0.5">{event.date}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Documents */}
          <div className="bg-white rounded-2xl border border-slate-100 shadow-sm p-5">
            <div className="flex items-center justify-between mb-4">
              <h3 className="font-semibold text-slate-900">Dokumente</h3>
              <button className="text-xs text-indigo-600 hover:underline font-medium">+ Dokument hochladen</button>
            </div>
            <div className="space-y-2">
              {documents.map((doc) => (
                <div key={doc.name} className="flex items-center justify-between p-3 rounded-xl border border-slate-100 hover:bg-slate-50 transition-colors">
                  <div className="flex items-center gap-3">
                    <div className="w-8 h-8 rounded-lg bg-rose-50 flex items-center justify-center">
                      <FileText className="w-4 h-4 text-rose-500" />
                    </div>
                    <div>
                      <div className="text-sm font-medium text-slate-800">{doc.name}</div>
                      <div className="text-xs text-slate-400">{doc.type} · {doc.date}</div>
                    </div>
                  </div>
                  <button className="text-xs text-indigo-600 hover:underline">Download</button>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

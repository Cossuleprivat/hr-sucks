"use client";

import { use } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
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
import { useApp } from "@/contexts/AppContext";
import { formatDate } from "@/lib/initialData";

export default function EmployeeDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = use(params);
  const { employees } = useApp();
  const router = useRouter();

  const employee = employees.find((e) => e.id === id);

  if (!employee) {
    return (
      <div className="p-8">
        <div className="flex items-center gap-4 mb-6">
          <Link href="/app/employees" className="p-2 rounded-lg hover:bg-slate-200 transition-colors">
            <ArrowLeft className="w-4 h-4 text-slate-600" />
          </Link>
          <h1 className="text-2xl font-bold text-slate-900">Mitarbeiter nicht gefunden</h1>
        </div>
        <p className="text-slate-500">
          Der gesuchte Mitarbeiter existiert nicht oder wurde gelöscht.
        </p>
        <Link
          href="/app/employees"
          className="mt-4 inline-block text-indigo-600 hover:underline text-sm"
        >
          Zurück zur Übersicht
        </Link>
      </div>
    );
  }

  const monthlySalary =
    employee.salary > 0
      ? `${Math.round(employee.salary / 12).toLocaleString("de-DE")} €`
      : "–";
  const annualSalary =
    employee.salary > 0
      ? `${employee.salary.toLocaleString("de-DE")} €`
      : "–";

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
          <Link
            href={`/app/employees/${id}/edit`}
            className="flex items-center gap-2 px-4 py-2 border border-slate-200 rounded-lg text-sm text-slate-600 hover:bg-slate-50 transition-colors"
          >
            <Pencil className="w-4 h-4" />
            Bearbeiten
          </Link>
          <button className="p-2 rounded-lg border border-slate-200 hover:bg-slate-50 transition-colors">
            <MoreHorizontal className="w-4 h-4 text-slate-600" />
          </button>
        </div>
      </div>

      <div className="grid grid-cols-3 gap-6">
        {/* Left: Profile card */}
        <div className="space-y-5">
          <div className="bg-white rounded-2xl border border-slate-100 shadow-sm p-6 text-center">
            <div
              className={`w-20 h-20 rounded-2xl ${employee.avatarColor} flex items-center justify-center text-2xl font-bold text-white mx-auto mb-4`}
            >
              {employee.initials}
            </div>
            <h2 className="text-xl font-bold text-slate-900">
              {employee.firstName} {employee.lastName}
            </h2>
            <p className="text-slate-500 text-sm mt-1">{employee.role}</p>
            <span className="inline-block mt-3 text-xs font-medium px-3 py-1 rounded-full bg-emerald-100 text-emerald-700">
              {employee.status}
            </span>
          </div>

          <div className="bg-white rounded-2xl border border-slate-100 shadow-sm p-5 space-y-4">
            <h3 className="font-semibold text-slate-900 text-sm">Kontaktdaten</h3>
            <div className="space-y-3">
              {[
                { key: "email", icon: Mail, label: employee.email || "–" },
                { key: "phone", icon: Phone, label: employee.phone || "–" },
                { key: "location", icon: MapPin, label: employee.location || "–" },
              ].map(({ key, icon: Icon, label }) => (
                <div key={key} className="flex items-center gap-2.5 text-sm text-slate-600">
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
                { icon: Calendar, label: "Eintrittsdatum", value: formatDate(employee.startDate) },
                { icon: Calendar, label: "Geburtstag", value: formatDate(employee.birthDate) },
                { icon: Building2, label: "Abteilung", value: employee.department },
                { icon: Building2, label: "Vertragsart", value: employee.contractType },
                { icon: Building2, label: "Manager", value: employee.manager || "–" },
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

        {/* Right: Stats + info */}
        <div className="col-span-2 space-y-5">
          {/* Quick stats */}
          <div className="grid grid-cols-3 gap-4">
            {[
              {
                icon: CalendarOff,
                label: "Urlaubsanspruch",
                value: `${employee.vacationDays}`,
                sub: "Tage / Jahr",
                color: "text-amber-600 bg-amber-50",
              },
              {
                icon: Clock,
                label: "Vertragsart",
                value: employee.contractType,
                sub: "Beschäftigung",
                color: "text-indigo-600 bg-indigo-50",
              },
              {
                icon: Banknote,
                label: "Monatsgehalt",
                value: monthlySalary,
                sub: `${annualSalary} / Jahr`,
                color: "text-emerald-600 bg-emerald-50",
              },
            ].map(({ icon: Icon, label, value, sub, color }) => (
              <div key={label} className="bg-white rounded-2xl border border-slate-100 shadow-sm p-5">
                <div className={`w-9 h-9 rounded-xl ${color} flex items-center justify-center mb-3`}>
                  <Icon className="w-4 h-4" />
                </div>
                <div className="text-xl font-bold text-slate-900">{value}</div>
                <div className="text-xs text-slate-400 mt-0.5">{label} · {sub}</div>
              </div>
            ))}
          </div>

          {/* Additional details */}
          <div className="bg-white rounded-2xl border border-slate-100 shadow-sm p-5">
            <h3 className="font-semibold text-slate-900 mb-5">Weitere Angaben</h3>
            <div className="grid grid-cols-2 gap-4 text-sm">
              {[
                { label: "E-Mail", value: employee.email || "–" },
                { label: "Telefon", value: employee.phone || "–" },
                { label: "Geschlecht", value: employee.gender || "–" },
                { label: "IBAN", value: employee.iban || "–" },
                { label: "Steuerklasse", value: employee.taxClass || "–" },
                { label: "Jahresgehalt (brutto)", value: annualSalary },
              ].map(({ label, value }) => (
                <div key={label} className="flex flex-col gap-0.5">
                  <span className="text-xs text-slate-400">{label}</span>
                  <span className="text-slate-800 font-medium">{value}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Documents placeholder */}
          <div className="bg-white rounded-2xl border border-slate-100 shadow-sm p-5">
            <div className="flex items-center justify-between mb-4">
              <h3 className="font-semibold text-slate-900">Dokumente</h3>
              <button className="text-xs text-indigo-600 hover:underline font-medium">
                + Dokument hochladen
              </button>
            </div>
            <div className="py-6 text-center text-slate-400 text-sm">
              <FileText className="w-8 h-8 mx-auto mb-2 opacity-30" />
              Noch keine Dokumente vorhanden.
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

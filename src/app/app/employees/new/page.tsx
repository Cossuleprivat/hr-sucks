"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { ArrowLeft, Save } from "lucide-react";
import { useApp } from "@/contexts/AppContext";
import type { Department, ContractType } from "@/lib/types";

const AVATAR_COLORS = [
  "bg-indigo-500", "bg-rose-500", "bg-amber-500", "bg-violet-500",
  "bg-emerald-500", "bg-sky-500", "bg-teal-500", "bg-pink-500",
  "bg-orange-500", "bg-cyan-500",
];

function getInitials(first: string, last: string) {
  return `${first.charAt(0)}${last.charAt(0)}`.toUpperCase();
}

function randomColor() {
  return AVATAR_COLORS[Math.floor(Math.random() * AVATAR_COLORS.length)];
}

export default function NewEmployeePage() {
  const { addEmployee, employees } = useApp();
  const router = useRouter();

  const [form, setForm] = useState({
    firstName: "",
    lastName: "",
    email: "",
    phone: "",
    birthDate: "",
    gender: "",
    role: "",
    department: "" as Department | "",
    startDate: "",
    contractType: "" as ContractType | "",
    manager: "",
    vacationDays: 30,
    salary: 0,
    salaryInterval: "Jährlich",
    iban: "",
    taxClass: "",
  });

  const [errors, setErrors] = useState<Record<string, string>>({});
  const [saving, setSaving] = useState(false);

  function set(field: string, value: string | number) {
    setForm((prev) => ({ ...prev, [field]: value }));
    setErrors((prev) => ({ ...prev, [field]: "" }));
  }

  function validate() {
    const e: Record<string, string> = {};
    if (!form.firstName.trim()) e.firstName = "Pflichtfeld";
    if (!form.lastName.trim()) e.lastName = "Pflichtfeld";
    if (!form.email.trim()) e.email = "Pflichtfeld";
    if (!form.role.trim()) e.role = "Pflichtfeld";
    if (!form.department) e.department = "Pflichtfeld";
    if (!form.startDate) e.startDate = "Pflichtfeld";
    if (!form.contractType) e.contractType = "Pflichtfeld";
    setErrors(e);
    return Object.keys(e).length === 0;
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!validate()) return;
    setSaving(true);
    try {
      const emp = await addEmployee({
        firstName: form.firstName.trim(),
        lastName: form.lastName.trim(),
        email: form.email.trim(),
        phone: form.phone.trim(),
        birthDate: form.birthDate,
        gender: form.gender,
        role: form.role.trim(),
        department: form.department as Department,
        startDate: form.startDate,
        contractType: form.contractType as ContractType,
        manager: form.manager,
        vacationDays: Number(form.vacationDays),
        salary: Number(form.salary),
        iban: form.iban.trim(),
        taxClass: form.taxClass,
        status: "aktiv",
        location: "",
        initials: getInitials(form.firstName, form.lastName),
        avatarColor: randomColor(),
      });
      router.push(`/app/employees/${emp.id}`);
    } finally {
      setSaving(false);
    }
  }

  const managerOptions = employees.map((e) => `${e.firstName} ${e.lastName}`);

  const fieldClass = (field: string) =>
    `w-full px-3 py-2.5 border rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent ${
      errors[field] ? "border-rose-400" : "border-slate-200"
    }`;

  return (
    <div className="p-8">
      <div className="flex items-center gap-4 mb-8">
        <Link
          href="/app/employees"
          className="p-2 rounded-lg hover:bg-slate-200 transition-colors"
        >
          <ArrowLeft className="w-4 h-4 text-slate-600" />
        </Link>
        <div>
          <h1 className="text-2xl font-bold text-slate-900">Neuen Mitarbeiter anlegen</h1>
          <p className="text-slate-500 text-sm mt-1">Pflichtfelder sind mit * markiert</p>
        </div>
      </div>

      <div className="max-w-3xl">
        <form onSubmit={handleSubmit} className="space-y-6">
          {/* Personal data */}
          <div className="bg-white rounded-2xl border border-slate-100 shadow-sm p-6">
            <h2 className="font-semibold text-slate-900 mb-5">Persönliche Daten</h2>
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1.5">Vorname *</label>
                <input
                  type="text"
                  value={form.firstName}
                  onChange={(e) => set("firstName", e.target.value)}
                  placeholder="Max"
                  className={fieldClass("firstName")}
                />
                {errors.firstName && <p className="text-xs text-rose-500 mt-1">{errors.firstName}</p>}
              </div>
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1.5">Nachname *</label>
                <input
                  type="text"
                  value={form.lastName}
                  onChange={(e) => set("lastName", e.target.value)}
                  placeholder="Mustermann"
                  className={fieldClass("lastName")}
                />
                {errors.lastName && <p className="text-xs text-rose-500 mt-1">{errors.lastName}</p>}
              </div>
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1.5">E-Mail *</label>
                <input
                  type="email"
                  value={form.email}
                  onChange={(e) => set("email", e.target.value)}
                  placeholder="max.mustermann@firma.de"
                  className={fieldClass("email")}
                />
                {errors.email && <p className="text-xs text-rose-500 mt-1">{errors.email}</p>}
              </div>
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1.5">Telefon</label>
                <input
                  type="tel"
                  value={form.phone}
                  onChange={(e) => set("phone", e.target.value)}
                  placeholder="+49 170 0000000"
                  className={fieldClass("phone")}
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1.5">Geburtsdatum</label>
                <input
                  type="date"
                  value={form.birthDate}
                  onChange={(e) => set("birthDate", e.target.value)}
                  className={fieldClass("birthDate")}
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1.5">Geschlecht</label>
                <select
                  value={form.gender}
                  onChange={(e) => set("gender", e.target.value)}
                  className={`${fieldClass("gender")} text-slate-700`}
                >
                  <option value="">Bitte wählen</option>
                  <option>Männlich</option>
                  <option>Weiblich</option>
                  <option>Divers</option>
                  <option>Keine Angabe</option>
                </select>
              </div>
            </div>
          </div>

          {/* Employment details */}
          <div className="bg-white rounded-2xl border border-slate-100 shadow-sm p-6">
            <h2 className="font-semibold text-slate-900 mb-5">Anstellungsdetails</h2>
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1.5">Position / Rolle *</label>
                <input
                  type="text"
                  value={form.role}
                  onChange={(e) => set("role", e.target.value)}
                  placeholder="z.B. Software Engineer"
                  className={fieldClass("role")}
                />
                {errors.role && <p className="text-xs text-rose-500 mt-1">{errors.role}</p>}
              </div>
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1.5">Abteilung *</label>
                <select
                  value={form.department}
                  onChange={(e) => set("department", e.target.value)}
                  className={`${fieldClass("department")} text-slate-700`}
                >
                  <option value="">Bitte wählen</option>
                  <option>Engineering</option>
                  <option>People & Culture</option>
                  <option>Produkt</option>
                  <option>Design</option>
                  <option>Vertrieb</option>
                  <option>Marketing</option>
                  <option>Finance</option>
                </select>
                {errors.department && <p className="text-xs text-rose-500 mt-1">{errors.department}</p>}
              </div>
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1.5">Eintrittsdatum *</label>
                <input
                  type="date"
                  value={form.startDate}
                  onChange={(e) => set("startDate", e.target.value)}
                  className={fieldClass("startDate")}
                />
                {errors.startDate && <p className="text-xs text-rose-500 mt-1">{errors.startDate}</p>}
              </div>
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1.5">Vertragsart *</label>
                <select
                  value={form.contractType}
                  onChange={(e) => set("contractType", e.target.value)}
                  className={`${fieldClass("contractType")} text-slate-700`}
                >
                  <option value="">Bitte wählen</option>
                  <option>Vollzeit</option>
                  <option>Teilzeit</option>
                  <option>Minijob</option>
                  <option>Werkstudent</option>
                  <option>Praktikum</option>
                  <option>Befristet</option>
                </select>
                {errors.contractType && <p className="text-xs text-rose-500 mt-1">{errors.contractType}</p>}
              </div>
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1.5">Vorgesetzte/r</label>
                <select
                  value={form.manager}
                  onChange={(e) => set("manager", e.target.value)}
                  className={`${fieldClass("manager")} text-slate-700`}
                >
                  <option value="">Bitte wählen</option>
                  {managerOptions.map((m) => (
                    <option key={m}>{m}</option>
                  ))}
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1.5">Urlaubsanspruch (Tage/Jahr)</label>
                <input
                  type="number"
                  value={form.vacationDays}
                  onChange={(e) => set("vacationDays", e.target.value)}
                  min={0}
                  max={365}
                  className={fieldClass("vacationDays")}
                />
              </div>
            </div>
          </div>

          {/* Salary */}
          <div className="bg-white rounded-2xl border border-slate-100 shadow-sm p-6">
            <h2 className="font-semibold text-slate-900 mb-5">Vergütung</h2>
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1.5">Jahresgehalt (brutto)</label>
                <div className="relative">
                  <span className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 text-sm">€</span>
                  <input
                    type="number"
                    value={form.salary || ""}
                    onChange={(e) => set("salary", e.target.value)}
                    placeholder="50000"
                    className={`${fieldClass("salary")} pl-7`}
                  />
                </div>
              </div>
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1.5">Gehaltsintervall</label>
                <select
                  value={form.salaryInterval}
                  onChange={(e) => set("salaryInterval", e.target.value)}
                  className={`${fieldClass("salaryInterval")} text-slate-700`}
                >
                  <option>Jährlich</option>
                  <option>Monatlich</option>
                  <option>Stündlich</option>
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1.5">IBAN</label>
                <input
                  type="text"
                  value={form.iban}
                  onChange={(e) => set("iban", e.target.value)}
                  placeholder="DE89 3704 0044 0532 0130 00"
                  className={fieldClass("iban")}
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1.5">Steuerklasse</label>
                <select
                  value={form.taxClass}
                  onChange={(e) => set("taxClass", e.target.value)}
                  className={`${fieldClass("taxClass")} text-slate-700`}
                >
                  <option value="">Bitte wählen</option>
                  {[1, 2, 3, 4, 5, 6].map((k) => (
                    <option key={k}>Steuerklasse {k}</option>
                  ))}
                </select>
              </div>
            </div>
          </div>

          {/* Actions */}
          <div className="flex items-center justify-between pt-2">
            <Link
              href="/app/employees"
              className="px-5 py-2.5 border border-slate-200 rounded-xl text-sm text-slate-600 hover:bg-slate-50 transition-colors"
            >
              Abbrechen
            </Link>
            <button
              type="submit"
              disabled={saving}
              className="flex items-center gap-2 bg-indigo-600 hover:bg-indigo-700 disabled:opacity-60 text-white text-sm font-medium px-6 py-2.5 rounded-xl transition-colors"
            >
              {saving ? (
                <span className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
              ) : (
                <Save className="w-4 h-4" />
              )}
              Mitarbeiter speichern
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

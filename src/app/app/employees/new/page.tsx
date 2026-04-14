import Link from "next/link";
import { ArrowLeft, Save } from "lucide-react";

export default function NewEmployeePage() {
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
        <form className="space-y-6">
          {/* Personal data */}
          <div className="bg-white rounded-2xl border border-slate-100 shadow-sm p-6">
            <h2 className="font-semibold text-slate-900 mb-5">Persönliche Daten</h2>
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1.5">Vorname *</label>
                <input
                  type="text"
                  placeholder="Max"
                  className="w-full px-3 py-2.5 border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1.5">Nachname *</label>
                <input
                  type="text"
                  placeholder="Mustermann"
                  className="w-full px-3 py-2.5 border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1.5">E-Mail *</label>
                <input
                  type="email"
                  placeholder="max.mustermann@firma.de"
                  className="w-full px-3 py-2.5 border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1.5">Telefon</label>
                <input
                  type="tel"
                  placeholder="+49 170 0000000"
                  className="w-full px-3 py-2.5 border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1.5">Geburtsdatum</label>
                <input
                  type="date"
                  className="w-full px-3 py-2.5 border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1.5">Geschlecht</label>
                <select className="w-full px-3 py-2.5 border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent text-slate-700">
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
                  placeholder="z.B. Software Engineer"
                  className="w-full px-3 py-2.5 border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1.5">Abteilung *</label>
                <select className="w-full px-3 py-2.5 border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent text-slate-700">
                  <option value="">Bitte wählen</option>
                  <option>Engineering</option>
                  <option>People & Culture</option>
                  <option>Produkt</option>
                  <option>Design</option>
                  <option>Vertrieb</option>
                  <option>Marketing</option>
                  <option>Finance</option>
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1.5">Eintrittsdatum *</label>
                <input
                  type="date"
                  className="w-full px-3 py-2.5 border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1.5">Vertragsart *</label>
                <select className="w-full px-3 py-2.5 border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent text-slate-700">
                  <option value="">Bitte wählen</option>
                  <option>Vollzeit</option>
                  <option>Teilzeit</option>
                  <option>Minijob</option>
                  <option>Werkstudent</option>
                  <option>Praktikum</option>
                  <option>Befristet</option>
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1.5">Vorgesetzte/r</label>
                <select className="w-full px-3 py-2.5 border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent text-slate-700">
                  <option value="">Bitte wählen</option>
                  <option>Sandra Weber (Engineering)</option>
                  <option>Anna Schmidt (HR)</option>
                  <option>Tom Fischer (Vertrieb)</option>
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1.5">Urlaubsanspruch (Tage/Jahr)</label>
                <input
                  type="number"
                  placeholder="30"
                  defaultValue={30}
                  className="w-full px-3 py-2.5 border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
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
                    placeholder="50000"
                    className="w-full pl-7 pr-4 py-2.5 border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
                  />
                </div>
              </div>
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1.5">Gehaltsintervall</label>
                <select className="w-full px-3 py-2.5 border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent text-slate-700">
                  <option>Jährlich</option>
                  <option>Monatlich</option>
                  <option>Stündlich</option>
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1.5">IBAN</label>
                <input
                  type="text"
                  placeholder="DE89 3704 0044 0532 0130 00"
                  className="w-full px-3 py-2.5 border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1.5">Steuerklasse</label>
                <select className="w-full px-3 py-2.5 border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent text-slate-700">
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
              className="flex items-center gap-2 bg-indigo-600 hover:bg-indigo-700 text-white text-sm font-medium px-6 py-2.5 rounded-xl transition-colors"
            >
              <Save className="w-4 h-4" />
              Mitarbeiter speichern
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

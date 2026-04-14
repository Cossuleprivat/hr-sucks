import {
  Building2,
  Bell,
  Shield,
  Users,
  Palette,
  Globe,
  Webhook,
  Save,
  ChevronRight,
} from "lucide-react";

const settingsSections = [
  { icon: Building2, label: "Unternehmen", desc: "Name, Logo, Adresse, Steuerdaten", active: true },
  { icon: Users, label: "Benutzer & Rollen", desc: "Zugriffsrechte und Benutzergruppen", active: false },
  { icon: Bell, label: "Benachrichtigungen", desc: "E-Mail, Slack, Push-Alerts", active: false },
  { icon: Shield, label: "Datenschutz & DSGVO", desc: "Datenspeicherung, Löschfristen", active: false },
  { icon: Palette, label: "Erscheinungsbild", desc: "Farben, Logo, White-Label", active: false },
  { icon: Globe, label: "Sprache & Region", desc: "Sprache, Zeitzone, Datumsformat", active: false },
  { icon: Webhook, label: "Integrationen & API", desc: "DATEV, Slack, Webhooks, API-Keys", active: false },
];

export default function SettingsPage() {
  return (
    <div className="p-8">
      <div className="mb-6">
        <h1 className="text-2xl font-bold text-slate-900">Einstellungen</h1>
        <p className="text-slate-500 text-sm mt-1">Unternehmens- und App-Konfiguration</p>
      </div>

      <div className="grid grid-cols-4 gap-6">
        {/* Sidebar nav */}
        <div className="bg-white rounded-2xl border border-slate-100 shadow-sm p-3 h-fit">
          {settingsSections.map(({ icon: Icon, label, desc, active }) => (
            <button
              key={label}
              className={`w-full flex items-center gap-3 px-3 py-3 rounded-xl text-left transition-all ${
                active ? "bg-indigo-50 text-indigo-600" : "text-slate-600 hover:bg-slate-50"
              }`}
            >
              <Icon className={`w-4 h-4 flex-shrink-0 ${active ? "text-indigo-600" : "text-slate-400"}`} />
              <div className="min-w-0">
                <div className={`text-sm font-medium ${active ? "text-indigo-600" : "text-slate-700"}`}>{label}</div>
                <div className="text-xs text-slate-400 truncate">{desc}</div>
              </div>
              <ChevronRight className={`w-3.5 h-3.5 ml-auto flex-shrink-0 ${active ? "text-indigo-400" : "text-slate-300"}`} />
            </button>
          ))}
        </div>

        {/* Content */}
        <div className="col-span-3 space-y-5">
          {/* Company info */}
          <div className="bg-white rounded-2xl border border-slate-100 shadow-sm p-6">
            <h2 className="font-semibold text-slate-900 mb-5">Unternehmensdaten</h2>
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1.5">Unternehmensname</label>
                <input
                  type="text"
                  defaultValue="Acme Corp"
                  className="w-full px-3 py-2.5 border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1.5">Rechtsform</label>
                <select className="w-full px-3 py-2.5 border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500 text-slate-700">
                  <option>GmbH</option>
                  <option>AG</option>
                  <option>UG</option>
                  <option>GbR</option>
                  <option>Einzelunternehmen</option>
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1.5">Straße und Hausnummer</label>
                <input
                  type="text"
                  defaultValue="Beispielstraße 42"
                  className="w-full px-3 py-2.5 border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1.5">PLZ / Stadt</label>
                <input
                  type="text"
                  defaultValue="10115 Berlin"
                  className="w-full px-3 py-2.5 border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1.5">Steuernummer</label>
                <input
                  type="text"
                  placeholder="11/234/56789"
                  className="w-full px-3 py-2.5 border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1.5">Betriebsnummer (SV)</label>
                <input
                  type="text"
                  placeholder="12345678"
                  className="w-full px-3 py-2.5 border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500"
                />
              </div>
            </div>
          </div>

          {/* Work hours */}
          <div className="bg-white rounded-2xl border border-slate-100 shadow-sm p-6">
            <h2 className="font-semibold text-slate-900 mb-5">Arbeitszeitregelungen</h2>
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1.5">Regelarbeitszeit / Tag (Std.)</label>
                <input
                  type="number"
                  defaultValue={8}
                  className="w-full px-3 py-2.5 border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1.5">Arbeitstage pro Woche</label>
                <input
                  type="number"
                  defaultValue={5}
                  className="w-full px-3 py-2.5 border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1.5">Standard-Urlaubstage / Jahr</label>
                <input
                  type="number"
                  defaultValue={30}
                  className="w-full px-3 py-2.5 border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1.5">Bundesland (für Feiertage)</label>
                <select className="w-full px-3 py-2.5 border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500 text-slate-700">
                  <option>Berlin</option>
                  <option>Bayern</option>
                  <option>Baden-Württemberg</option>
                  <option>Nordrhein-Westfalen</option>
                  <option>Hamburg</option>
                  <option>Hessen</option>
                </select>
              </div>
            </div>
          </div>

          {/* Integrations */}
          <div className="bg-white rounded-2xl border border-slate-100 shadow-sm p-6">
            <h2 className="font-semibold text-slate-900 mb-5">Integrationen</h2>
            <div className="space-y-3">
              {[
                { name: "DATEV", desc: "Lohnbuchhaltung & Steuerberater-Export", connected: true },
                { name: "Slack", desc: "Benachrichtigungen in Slack-Channels", connected: false },
                { name: "Google Workspace", desc: "SSO und Kalender-Sync", connected: true },
                { name: "Personio (Migration)", desc: "Daten aus Personio importieren", connected: false },
              ].map(({ name, desc, connected }) => (
                <div key={name} className="flex items-center justify-between p-4 rounded-xl border border-slate-100 hover:bg-slate-50 transition-colors">
                  <div>
                    <div className="text-sm font-semibold text-slate-800">{name}</div>
                    <div className="text-xs text-slate-400 mt-0.5">{desc}</div>
                  </div>
                  <div className="flex items-center gap-3">
                    {connected && (
                      <span className="text-xs font-medium text-emerald-600 bg-emerald-50 px-2 py-0.5 rounded-full">Verbunden</span>
                    )}
                    <button className={`text-sm font-medium px-4 py-1.5 rounded-lg transition-colors ${
                      connected
                        ? "text-slate-600 border border-slate-200 hover:bg-slate-50"
                        : "bg-indigo-600 text-white hover:bg-indigo-700"
                    }`}>
                      {connected ? "Trennen" : "Verbinden"}
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="flex justify-end">
            <button className="flex items-center gap-2 bg-indigo-600 hover:bg-indigo-700 text-white text-sm font-medium px-6 py-2.5 rounded-xl transition-colors">
              <Save className="w-4 h-4" />
              Einstellungen speichern
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

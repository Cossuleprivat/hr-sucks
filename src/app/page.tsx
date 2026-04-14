import Link from "next/link";
import {
  Users,
  Clock,
  CalendarOff,
  FileText,
  BarChart3,
  Shield,
  ChevronRight,
  Check,
  Star,
  Zap,
  Globe,
  HeartHandshake,
} from "lucide-react";

export default function LandingPage() {
  return (
    <div className="flex flex-col min-h-screen bg-white">
      {/* Navbar */}
      <header className="sticky top-0 z-50 bg-white border-b border-slate-100 shadow-sm">
        <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
          <Link href="/" className="flex items-center gap-2">
            <div className="w-8 h-8 bg-indigo-600 rounded-lg flex items-center justify-center">
              <HeartHandshake className="w-5 h-5 text-white" />
            </div>
            <span className="text-xl font-bold text-slate-900">hr-sucks</span>
          </Link>
          <nav className="hidden md:flex items-center gap-8">
            <a href="#features" className="text-sm text-slate-600 hover:text-indigo-600 transition-colors">Features</a>
            <a href="#pricing" className="text-sm text-slate-600 hover:text-indigo-600 transition-colors">Preise</a>
            <a href="#testimonials" className="text-sm text-slate-600 hover:text-indigo-600 transition-colors">Kundenstimmen</a>
          </nav>
          <div className="flex items-center gap-3">
            <Link
              href="/app/dashboard"
              className="text-sm text-slate-600 hover:text-indigo-600 transition-colors font-medium"
            >
              Demo ansehen
            </Link>
            <Link
              href="/app/dashboard"
              className="bg-indigo-600 hover:bg-indigo-700 text-white text-sm font-medium px-4 py-2 rounded-lg transition-colors"
            >
              Kostenlos starten
            </Link>
          </div>
        </div>
      </header>

      {/* Hero */}
      <section className="bg-gradient-to-br from-indigo-50 via-white to-violet-50 pt-20 pb-28">
        <div className="max-w-7xl mx-auto px-6 text-center">
          <div className="inline-flex items-center gap-2 bg-indigo-100 text-indigo-700 text-sm font-medium px-4 py-1.5 rounded-full mb-6">
            <Zap className="w-3.5 h-3.5" />
            HR-Software, die endlich Sinn macht
          </div>
          <h1 className="text-5xl md:text-6xl font-extrabold text-slate-900 leading-tight mb-6">
            HR-Management <br />
            <span className="text-indigo-600">ohne den ganzen Frust</span>
          </h1>
          <p className="text-xl text-slate-500 max-w-2xl mx-auto mb-10">
            Mitarbeiterverwaltung, Zeiterfassung, Urlaubsanträge und Gehaltsabrechnungen –
            alles in einer Plattform. Endlich HR-Software, die dein Team liebt.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              href="/app/dashboard"
              className="bg-indigo-600 hover:bg-indigo-700 text-white font-semibold px-8 py-3.5 rounded-xl transition-colors flex items-center justify-center gap-2"
            >
              Demo starten <ChevronRight className="w-4 h-4" />
            </Link>
            <a
              href="#features"
              className="bg-white border border-slate-200 hover:border-indigo-300 text-slate-700 font-semibold px-8 py-3.5 rounded-xl transition-colors"
            >
              Features entdecken
            </a>
          </div>
          <p className="mt-6 text-sm text-slate-400">
            Keine Kreditkarte. Keine versteckten Kosten. Kein Bullshit.
          </p>

          {/* Hero mockup */}
          <div className="mt-16 relative max-w-5xl mx-auto">
            <div className="bg-white rounded-2xl shadow-2xl border border-slate-100 overflow-hidden">
              <div className="bg-slate-800 h-10 flex items-center px-4 gap-2">
                <div className="w-3 h-3 rounded-full bg-red-400" />
                <div className="w-3 h-3 rounded-full bg-yellow-400" />
                <div className="w-3 h-3 rounded-full bg-green-400" />
                <div className="flex-1 mx-4 bg-slate-700 rounded-md h-5" />
              </div>
              <div className="flex h-72">
                <div className="w-52 bg-slate-900 p-4 flex flex-col gap-2">
                  {["Dashboard", "Mitarbeiter", "Zeiterfassung", "Abwesenheiten", "Abrechnung", "Dokumente"].map((item, i) => (
                    <div
                      key={item}
                      className={`px-3 py-2 rounded-lg text-sm ${i === 0 ? "bg-indigo-600 text-white" : "text-slate-400"}`}
                    >
                      {item}
                    </div>
                  ))}
                </div>
                <div className="flex-1 p-6 bg-slate-50">
                  <div className="grid grid-cols-4 gap-4 mb-6">
                    {[
                      { label: "Mitarbeiter", value: "142", color: "bg-indigo-500" },
                      { label: "Anwesend", value: "118", color: "bg-emerald-500" },
                      { label: "Im Urlaub", value: "14", color: "bg-amber-500" },
                      { label: "Krank", value: "10", color: "bg-rose-500" },
                    ].map((stat) => (
                      <div key={stat.label} className="bg-white rounded-xl p-3 shadow-sm">
                        <div className={`w-6 h-1.5 rounded-full ${stat.color} mb-2`} />
                        <div className="text-lg font-bold text-slate-800">{stat.value}</div>
                        <div className="text-xs text-slate-400">{stat.label}</div>
                      </div>
                    ))}
                  </div>
                  <div className="grid grid-cols-2 gap-4">
                    <div className="bg-white rounded-xl p-3 shadow-sm h-20">
                      <div className="text-xs text-slate-400 mb-2">Geburtstage diese Woche</div>
                      <div className="flex gap-2">
                        {["ML", "KS", "TR"].map((i) => (
                          <div key={i} className="w-7 h-7 rounded-full bg-indigo-100 flex items-center justify-center text-xs font-bold text-indigo-600">{i}</div>
                        ))}
                      </div>
                    </div>
                    <div className="bg-white rounded-xl p-3 shadow-sm h-20">
                      <div className="text-xs text-slate-400 mb-2">Offene Anträge</div>
                      <div className="text-2xl font-bold text-slate-800">7</div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Logos / Social proof */}
      <section className="py-12 border-y border-slate-100 bg-slate-50">
        <div className="max-w-7xl mx-auto px-6">
          <p className="text-center text-sm text-slate-400 mb-8">Vertraut von über 3.000 Unternehmen</p>
          <div className="flex flex-wrap justify-center gap-12 items-center opacity-40">
            {["Acme Corp", "Stellar GmbH", "TechFlow AG", "MindBridge", "Nexus Labs", "Orbit Studios"].map((name) => (
              <span key={name} className="text-lg font-bold text-slate-600">{name}</span>
            ))}
          </div>
        </div>
      </section>

      {/* Features */}
      <section id="features" className="py-24">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-slate-900 mb-4">Alles was du brauchst, nichts was du nicht brauchst</h2>
            <p className="text-lg text-slate-500 max-w-xl mx-auto">
              Sechs Module, die nahtlos zusammenarbeiten. Kein Chaos, kein Wildwuchs.
            </p>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              {
                icon: Users,
                title: "Mitarbeiterverwaltung",
                desc: "Digitale Personalakten, Organigramm, Vertragsmanagement und Onboarding – alles an einem Ort.",
                href: "/app/employees",
                color: "bg-indigo-50 text-indigo-600",
              },
              {
                icon: Clock,
                title: "Zeiterfassung",
                desc: "Stempeluhr, Stundenzettel und Überstunden-Management. DSGVO-konform und minutengenau.",
                href: "/app/time-tracking",
                color: "bg-emerald-50 text-emerald-600",
              },
              {
                icon: CalendarOff,
                title: "Abwesenheiten",
                desc: "Urlaubsanträge, Genehmigungsworkflows, Krankmeldungen und Abwesenheitskalender.",
                href: "/app/absences",
                color: "bg-amber-50 text-amber-600",
              },
              {
                icon: FileText,
                title: "Lohnabrechnung",
                desc: "Gehaltsabrechnungen erstellen, Lohnarten verwalten und DATEV-Export auf Knopfdruck.",
                href: "/app/payroll",
                color: "bg-rose-50 text-rose-600",
              },
              {
                icon: BarChart3,
                title: "Berichte & Analytics",
                desc: "Fluktuation, Headcount, Kosten – alle HR-Kennzahlen auf einen Blick.",
                href: "/app/dashboard",
                color: "bg-violet-50 text-violet-600",
              },
              {
                icon: Shield,
                title: "Dokumentenmanagement",
                desc: "Verträge, Zeugnisse, Betriebsvereinbarungen – sicher gespeichert und sofort auffindbar.",
                href: "/app/documents",
                color: "bg-sky-50 text-sky-600",
              },
            ].map(({ icon: Icon, title, desc, href, color }) => (
              <Link
                key={title}
                href={href}
                className="group p-8 rounded-2xl border border-slate-100 hover:border-indigo-200 hover:shadow-lg transition-all"
              >
                <div className={`w-12 h-12 rounded-xl ${color} flex items-center justify-center mb-5`}>
                  <Icon className="w-6 h-6" />
                </div>
                <h3 className="text-lg font-semibold text-slate-900 mb-2">{title}</h3>
                <p className="text-slate-500 text-sm leading-relaxed">{desc}</p>
                <div className="mt-4 text-indigo-600 text-sm font-medium flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                  Mehr erfahren <ChevronRight className="w-3.5 h-3.5" />
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="py-20 bg-indigo-600">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
            {[
              { value: "3.200+", label: "Unternehmen" },
              { value: "142.000+", label: "Mitarbeiter verwaltet" },
              { value: "98%", label: "Kundenzufriedenheit" },
              { value: "4,8/5", label: "Bewertung ★" },
            ].map(({ value, label }) => (
              <div key={label}>
                <div className="text-4xl font-extrabold text-white mb-2">{value}</div>
                <div className="text-indigo-200 text-sm">{label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* How it works */}
      <section className="py-24 bg-slate-50">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-slate-900 mb-4">In 3 Schritten startklar</h2>
            <p className="text-lg text-slate-500">Keine wochenlange Einführung. Kein Berater-Rudel. Nur loslegen.</p>
          </div>
          <div className="grid md:grid-cols-3 gap-8">
            {[
              { step: "01", title: "Account anlegen", desc: "Kostenlos registrieren, Unternehmensdaten eingeben, fertig. Dauert 5 Minuten." },
              { step: "02", title: "Team importieren", desc: "CSV-Import oder manuell – deine Mitarbeiter sind sofort im System." },
              { step: "03", title: "HR automatisieren", desc: "Workflows einrichten, Module aktivieren und HR-Aufwand halbieren." },
            ].map(({ step, title, desc }) => (
              <div key={step} className="relative p-8 bg-white rounded-2xl border border-slate-100 shadow-sm">
                <div className="text-6xl font-black text-slate-100 mb-4">{step}</div>
                <h3 className="text-lg font-semibold text-slate-900 mb-2">{title}</h3>
                <p className="text-slate-500 text-sm leading-relaxed">{desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Pricing */}
      <section id="pricing" className="py-24">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-slate-900 mb-4">Faire Preise, keine Überraschungen</h2>
            <p className="text-lg text-slate-500">Pro Mitarbeiter, pro Monat. Skaliert mit dir.</p>
          </div>
          <div className="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto">
            {[
              {
                name: "Starter",
                price: "3",
                desc: "Für kleine Teams bis 25 Mitarbeiter",
                features: ["Mitarbeiterverwaltung", "Urlaubsanträge", "Dokumentenablage", "E-Mail Support"],
                cta: "Kostenlos testen",
                highlighted: false,
              },
              {
                name: "Professional",
                price: "7",
                desc: "Für wachsende Unternehmen",
                features: ["Alles aus Starter", "Zeiterfassung", "Lohnabrechnung", "Berichte & Analytics", "API-Zugang", "Prioritäts-Support"],
                cta: "14 Tage gratis",
                highlighted: true,
              },
              {
                name: "Enterprise",
                price: "12",
                desc: "Für Unternehmen ab 200 Mitarbeiter",
                features: ["Alles aus Professional", "Custom Workflows", "SSO / SAML", "Dedizierter Ansprechpartner", "SLA 99,9%", "On-Premise Option"],
                cta: "Kontakt aufnehmen",
                highlighted: false,
              },
            ].map(({ name, price, desc, features, cta, highlighted }) => (
              <div
                key={name}
                className={`rounded-2xl p-8 flex flex-col ${
                  highlighted
                    ? "bg-indigo-600 text-white shadow-2xl shadow-indigo-200 scale-105"
                    : "border border-slate-100 bg-white"
                }`}
              >
                <div className="mb-2">
                  <span className={`text-sm font-semibold uppercase tracking-wider ${highlighted ? "text-indigo-200" : "text-slate-400"}`}>
                    {name}
                  </span>
                </div>
                <div className="flex items-end gap-1 mb-2">
                  <span className={`text-5xl font-black ${highlighted ? "text-white" : "text-slate-900"}`}>
                    {price}€
                  </span>
                  <span className={`text-sm mb-2 ${highlighted ? "text-indigo-200" : "text-slate-400"}`}>
                    / MA / Monat
                  </span>
                </div>
                <p className={`text-sm mb-6 ${highlighted ? "text-indigo-200" : "text-slate-500"}`}>{desc}</p>
                <ul className="space-y-3 mb-8 flex-1">
                  {features.map((f) => (
                    <li key={f} className="flex items-center gap-2 text-sm">
                      <Check className={`w-4 h-4 flex-shrink-0 ${highlighted ? "text-indigo-200" : "text-emerald-500"}`} />
                      <span className={highlighted ? "text-indigo-100" : "text-slate-600"}>{f}</span>
                    </li>
                  ))}
                </ul>
                <Link
                  href="/app/dashboard"
                  className={`text-center py-3 rounded-xl font-semibold text-sm transition-colors ${
                    highlighted
                      ? "bg-white text-indigo-600 hover:bg-indigo-50"
                      : "bg-indigo-600 text-white hover:bg-indigo-700"
                  }`}
                >
                  {cta}
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section id="testimonials" className="py-24 bg-slate-50">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-slate-900 mb-4">Was unsere Kunden sagen</h2>
          </div>
          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                name: "Sandra M.",
                role: "HR-Leiterin, Acme Corp",
                quote: "Endlich eine HR-Software, die ich meinem Team nicht erklären muss. Onboarding in einem Tag, seitdem keine Beschwerden mehr.",
              },
              {
                name: "Tobias K.",
                role: "Geschäftsführer, TechFlow AG",
                quote: "Wir haben Personio getestet, HiBob, Factorial – hr-sucks schlägt alle in Sachen Bedienbarkeit. Und der Preis ist ein Witz (positiv).",
              },
              {
                name: "Lisa R.",
                role: "People & Culture, Nexus Labs",
                quote: "Urlaubsanträge, Stundenzettel, Gehaltsläufe – alles in einem Tool. Ich spare mindestens 8 Stunden pro Woche.",
              },
            ].map(({ name, role, quote }) => (
              <div key={name} className="bg-white p-8 rounded-2xl border border-slate-100 shadow-sm">
                <div className="flex gap-1 mb-4">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="w-4 h-4 fill-amber-400 text-amber-400" />
                  ))}
                </div>
                <p className="text-slate-600 text-sm leading-relaxed mb-6">&quot;{quote}&quot;</p>
                <div>
                  <div className="font-semibold text-slate-900">{name}</div>
                  <div className="text-xs text-slate-400">{role}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-24">
        <div className="max-w-4xl mx-auto px-6 text-center">
          <div className="bg-gradient-to-br from-indigo-600 to-violet-600 rounded-3xl p-16">
            <Globe className="w-12 h-12 text-indigo-200 mx-auto mb-6" />
            <h2 className="text-4xl font-bold text-white mb-4">Bereit, HR besser zu machen?</h2>
            <p className="text-indigo-200 text-lg mb-8 max-w-xl mx-auto">
              Starte heute kostenlos. Keine Kreditkarte, kein Vertrag, kein Stress.
            </p>
            <Link
              href="/app/dashboard"
              className="bg-white text-indigo-600 hover:bg-indigo-50 font-semibold px-10 py-4 rounded-xl inline-flex items-center gap-2 transition-colors text-lg"
            >
              Demo starten <ChevronRight className="w-5 h-5" />
            </Link>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-slate-100 py-12 mt-auto">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid md:grid-cols-4 gap-8">
            <div>
              <div className="flex items-center gap-2 mb-4">
                <div className="w-7 h-7 bg-indigo-600 rounded-lg flex items-center justify-center">
                  <HeartHandshake className="w-4 h-4 text-white" />
                </div>
                <span className="font-bold text-slate-900">hr-sucks</span>
              </div>
              <p className="text-sm text-slate-400">HR-Software, die endlich Sinn macht.</p>
            </div>
            <div>
              <h4 className="font-semibold text-slate-900 mb-3 text-sm">Produkt</h4>
              <ul className="space-y-2">
                {["Features", "Preise", "Roadmap", "Changelog"].map((item) => (
                  <li key={item}><a href="#" className="text-sm text-slate-400 hover:text-slate-600">{item}</a></li>
                ))}
              </ul>
            </div>
            <div>
              <h4 className="font-semibold text-slate-900 mb-3 text-sm">Ressourcen</h4>
              <ul className="space-y-2">
                {["Dokumentation", "Blog", "HR-Glossar", "Webinare"].map((item) => (
                  <li key={item}><a href="#" className="text-sm text-slate-400 hover:text-slate-600">{item}</a></li>
                ))}
              </ul>
            </div>
            <div>
              <h4 className="font-semibold text-slate-900 mb-3 text-sm">Unternehmen</h4>
              <ul className="space-y-2">
                {["Über uns", "Karriere", "Datenschutz", "Impressum"].map((item) => (
                  <li key={item}><a href="#" className="text-sm text-slate-400 hover:text-slate-600">{item}</a></li>
                ))}
              </ul>
            </div>
          </div>
          <div className="mt-10 pt-8 border-t border-slate-100 flex flex-col md:flex-row justify-between items-center gap-4">
            <p className="text-sm text-slate-400">© 2024 hr-sucks. Alle Rechte vorbehalten.</p>
            <p className="text-sm text-slate-400">Made with love für HR-Teams, die besseres verdienen.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}

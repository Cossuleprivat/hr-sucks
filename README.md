# hr-sucks

Modernes HR-Management-System, inspiriert von Personio – aber ohne den ganzen Frust.

## Tech Stack

- **Framework:** Next.js 15 (App Router, TypeScript)
- **Styling:** Tailwind CSS v4
- **Icons:** lucide-react
- **Sprache:** Deutsch

---

## Seiten & Features

### Landingpage (`/`)
- Navigation mit Logo, Links, CTA-Buttons
- Hero-Section mit App-Mockup
- Features-Übersicht (6 Module, klickbar)
- Statistik-Banner
- "In 3 Schritten"-Erklärung
- Pricing-Tabelle (Starter / Professional / Enterprise)
- Kundenstimmen / Testimonials
- CTA-Banner + Footer

---

### App-Bereich (`/app/*`)

Alle App-Seiten teilen ein gemeinsames Layout mit dunkler Sidebar-Navigation.

#### Dashboard (`/app/dashboard`)
- Begrüßung mit aktuellem Datum
- 4 KPI-Kacheln: Mitarbeiter gesamt, heute anwesend, im Urlaub, krank
- Tabelle der aktuellen Abwesenheiten
- Offene Anträge mit Schnell-Aktionen
- Geburtstage diese Woche
- Schnellzugriff-Aktionen (4 Kacheln)

#### Mitarbeiterverwaltung (`/app/employees`)
- Tabelle aller Mitarbeiter mit Avatar, Rolle, Abteilung, Kontakt, Status
- Abteilungs-Filter + Freitextsuche
- Export-Button
- Pagination
- Status-Labels (Aktiv / Krank / Urlaub / Elternzeit)

#### Mitarbeiterprofil (`/app/employees/[id]`)
- Profilkarte mit Kontaktdaten & Anstellungsdetails
- KPI-Kacheln: Urlaubsstand, Überstunden, Gehalt
- Karriere-Timeline mit Ereignissen (Beförderung, Gehalt, Training etc.)
- Dokumente-Liste mit Download-Link

#### Mitarbeiter anlegen (`/app/employees/new`)
- Formular: Persönliche Daten, Anstellungsdetails, Vergütung
- Felder: Vor-/Nachname, E-Mail, Telefon, Geburtstag, Position, Abteilung, Eintrittsdatum, Vertragsart, Vorgesetzte/r, Urlaubsanspruch, Gehalt, IBAN, Steuerklasse

#### Zeiterfassung (`/app/time-tracking`)
- Live-Stempeluhr (Start/Stop-Button)
- Wochenansicht mit Einträgen (Beginn, Ende, Pause, Gesamtzeit, Projekt)
- Monatsverlauf-Balkendiagramm (Normal / Überstunden / Frei)
- Wochenstatistiken und Überstunden-Konto
- Team-Übersicht der Wochenstunden
- Freigabe-Status mit "Zur Freigabe einreichen"

#### Abwesenheiten (`/app/absences`)
- 4 KPI-Kacheln: Resturlaub Ø, ausstehende Anträge, heute abwesend, Quote
- Tab-Navigation: Anträge / Kalender / Team-Übersicht
- Tabelle aller Abwesenheiten mit Typ, Zeitraum, Status
- Genehmigen / Ablehnen Buttons für ausstehende Anträge
- Mini-Team-Kalender (Wochen-Ansicht)

#### Lohnabrechnung (`/app/payroll`)
- 4 KPI-Kacheln: Bruttogehalt, Mitarbeiteranzahl, Ø Gehalt, offene Korrekturen
- Abrechnungsvorschau mit Brutto/Netto/Steuer/SV je Mitarbeiter
- Status je Mitarbeiter (Bereit / In Prüfung / Fehler)
- Vergangene Abrechnungsläufe mit Download
- Checkliste für den Abrechnungslauf
- DATEV-Export + "Abrechnungslauf starten"

#### Dokumente (`/app/documents`)
- Ordner-Übersicht (6 Kategorien mit Dateianzahl)
- Dateitabelle mit Vorschau, Download, Teilen, Löschen
- Vertraulich-Label für sensitive Dokumente
- Drag-and-Drop Upload-Zone
- Such- und Filterfunktion

#### Einstellungen (`/app/settings`)
- Sidebar-Navigation mit 7 Kategorien
- Unternehmensdaten (Name, Rechtsform, Adresse, Steuernummern)
- Arbeitszeitregelungen (Tagesarbeitszeit, Urlaubsanspruch, Bundesland)
- Integrationen (DATEV, Slack, Google Workspace, Personio-Import)

---

## Projektstruktur

```
src/
├── app/
│   ├── page.tsx                    # Landingpage
│   ├── layout.tsx                  # Root Layout
│   ├── globals.css
│   └── app/
│       ├── layout.tsx              # App Layout mit Sidebar
│       ├── dashboard/page.tsx
│       ├── employees/
│       │   ├── page.tsx            # Mitarbeiterliste
│       │   ├── new/page.tsx        # Mitarbeiter anlegen
│       │   └── [id]/page.tsx       # Mitarbeiterprofil
│       ├── time-tracking/page.tsx
│       ├── absences/page.tsx
│       ├── payroll/page.tsx
│       ├── documents/page.tsx
│       └── settings/page.tsx
└── components/
    └── AppSidebar.tsx              # Sidebar-Navigation
```

---

## Entwicklung

```bash
npm install
npm run dev
```

App läuft auf [http://localhost:3000](http://localhost:3000).

---

## Offene Punkte / TODO

- [ ] Login / Authentifizierung (geplant für später)
- [ ] Echte Datenbankanbindung (z.B. Supabase)
- [ ] Interaktive Filter und Suche (clientseitig)
- [ ] Formular-Validierung und -Speicherung
- [ ] Benachrichtigungs-System
- [ ] Mobile-Optimierung

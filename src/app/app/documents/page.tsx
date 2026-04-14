import {
  Search,
  Upload,
  Folder,
  FileText,
  Download,
  Eye,
  Trash2,
  MoreHorizontal,
  Filter,
  Grid3X3,
  List,
  Lock,
  Share2,
} from "lucide-react";

const folders = [
  { name: "Arbeitsverträge", count: 142, icon: "📄", color: "bg-indigo-50 border-indigo-100" },
  { name: "Gehaltsabrechnungen", count: 1704, icon: "💰", color: "bg-emerald-50 border-emerald-100" },
  { name: "Zeugnisse & Referenzen", count: 89, icon: "🏆", color: "bg-amber-50 border-amber-100" },
  { name: "Betriebsvereinbarungen", count: 12, icon: "📋", color: "bg-violet-50 border-violet-100" },
  { name: "Weiterbildungen", count: 247, icon: "🎓", color: "bg-rose-50 border-rose-100" },
  { name: "Onboarding", count: 18, icon: "👋", color: "bg-sky-50 border-sky-100" },
];

const recentDocs = [
  { id: "1", name: "Arbeitsvertrag_MaxMustermann.pdf", folder: "Arbeitsverträge", size: "245 KB", modified: "heute, 09:15", employee: "Max Mustermann", type: "PDF", restricted: false },
  { id: "2", name: "Gehaltsabrechnung_März_2024_Anna_Schmidt.pdf", folder: "Gehaltsabrechnungen", size: "180 KB", modified: "gestern, 16:00", employee: "Anna Schmidt", type: "PDF", restricted: true },
  { id: "3", name: "AWS_Zertifikat_Max_Mustermann.pdf", folder: "Weiterbildungen", size: "520 KB", modified: "15.09.2023", employee: "Max Mustermann", type: "PDF", restricted: false },
  { id: "4", name: "Zeugnis_Lisa_Wagner_Vorbeschäftigung.pdf", folder: "Zeugnisse & Referenzen", size: "310 KB", modified: "01.04.2024", employee: "Lisa Wagner", type: "PDF", restricted: false },
  { id: "5", name: "Betriebsvereinbarung_Homeoffice.pdf", folder: "Betriebsvereinbarungen", size: "890 KB", modified: "01.01.2024", employee: "Alle", type: "PDF", restricted: false },
  { id: "6", name: "Onboarding_Checkliste_Eva_Klein.xlsx", folder: "Onboarding", size: "45 KB", modified: "15.02.2023", employee: "Eva Klein", type: "XLSX", restricted: false },
  { id: "7", name: "Gehaltsabrechnung_März_2024_Jan_Berger.pdf", folder: "Gehaltsabrechnungen", size: "178 KB", modified: "gestern, 16:00", employee: "Jan Berger", type: "PDF", restricted: true },
  { id: "8", name: "Änderungsvertrag_Tom_Fischer.pdf", folder: "Arbeitsverträge", size: "201 KB", modified: "01.06.2023", employee: "Tom Fischer", type: "PDF", restricted: false },
];

const typeColors: Record<string, string> = {
  PDF: "bg-rose-100 text-rose-700",
  XLSX: "bg-emerald-100 text-emerald-700",
  DOCX: "bg-blue-100 text-blue-700",
};

export default function DocumentsPage() {
  return (
    <div className="p-8">
      {/* Header */}
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">Dokumente</h1>
          <p className="text-slate-500 text-sm mt-1">2.212 Dokumente · 4,8 GB genutzt</p>
        </div>
        <div className="flex items-center gap-3">
          <button className="flex items-center gap-2 px-4 py-2 border border-slate-200 rounded-lg text-sm text-slate-600 hover:bg-slate-50 transition-colors">
            <Folder className="w-4 h-4" />
            Ordner erstellen
          </button>
          <button className="flex items-center gap-2 bg-indigo-600 hover:bg-indigo-700 text-white text-sm font-medium px-4 py-2 rounded-lg transition-colors">
            <Upload className="w-4 h-4" />
            Dokument hochladen
          </button>
        </div>
      </div>

      {/* Search & filters */}
      <div className="flex items-center gap-3 mb-6">
        <div className="relative flex-1 max-w-md">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
          <input
            type="text"
            placeholder="Dokumente durchsuchen..."
            className="w-full pl-9 pr-4 py-2.5 border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
          />
        </div>
        <button className="flex items-center gap-2 px-3 py-2.5 border border-slate-200 rounded-xl text-sm text-slate-600 hover:bg-slate-50 transition-colors">
          <Filter className="w-4 h-4" />
          Filter
        </button>
        <div className="flex items-center gap-1 border border-slate-200 rounded-xl p-1">
          <button className="p-1.5 rounded-lg bg-slate-100 text-slate-700">
            <Grid3X3 className="w-3.5 h-3.5" />
          </button>
          <button className="p-1.5 rounded-lg text-slate-400 hover:text-slate-600">
            <List className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>

      {/* Folders grid */}
      <div className="mb-8">
        <h2 className="text-sm font-semibold text-slate-500 uppercase tracking-wider mb-3">Ordner</h2>
        <div className="grid grid-cols-3 lg:grid-cols-6 gap-4">
          {folders.map((folder) => (
            <button
              key={folder.name}
              className={`p-4 rounded-2xl border text-left hover:shadow-md transition-all ${folder.color}`}
            >
              <div className="text-2xl mb-2">{folder.icon}</div>
              <div className="text-sm font-semibold text-slate-800 leading-tight">{folder.name}</div>
              <div className="text-xs text-slate-400 mt-1">{folder.count} Dateien</div>
            </button>
          ))}
        </div>
      </div>

      {/* Recent documents */}
      <div>
        <h2 className="text-sm font-semibold text-slate-500 uppercase tracking-wider mb-3">Zuletzt geändert</h2>
        <div className="bg-white rounded-2xl border border-slate-100 shadow-sm overflow-hidden">
          <table className="w-full">
            <thead>
              <tr className="bg-slate-50 border-b border-slate-100">
                <th className="px-5 py-3.5 text-left text-xs font-semibold text-slate-500 uppercase tracking-wider">Datei</th>
                <th className="px-4 py-3.5 text-left text-xs font-semibold text-slate-500 uppercase tracking-wider">Ordner</th>
                <th className="px-4 py-3.5 text-left text-xs font-semibold text-slate-500 uppercase tracking-wider">Mitarbeiter</th>
                <th className="px-4 py-3.5 text-left text-xs font-semibold text-slate-500 uppercase tracking-wider">Größe</th>
                <th className="px-4 py-3.5 text-left text-xs font-semibold text-slate-500 uppercase tracking-wider">Geändert</th>
                <th className="px-4 py-3.5" />
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-50">
              {recentDocs.map((doc) => (
                <tr key={doc.id} className="hover:bg-slate-50/50 transition-colors">
                  <td className="px-5 py-3.5">
                    <div className="flex items-center gap-3">
                      <div className="w-9 h-9 rounded-xl bg-rose-50 flex items-center justify-center flex-shrink-0">
                        <FileText className="w-4.5 h-4.5 text-rose-500" />
                      </div>
                      <div>
                        <div className="text-sm font-medium text-slate-800 max-w-64 truncate">{doc.name}</div>
                        <div className="flex items-center gap-1.5 mt-0.5">
                          <span className={`text-xs font-medium px-1.5 py-0.5 rounded ${typeColors[doc.type] || "bg-slate-100 text-slate-600"}`}>
                            {doc.type}
                          </span>
                          {doc.restricted && (
                            <span className="flex items-center gap-1 text-xs text-amber-600">
                              <Lock className="w-3 h-3" /> Vertraulich
                            </span>
                          )}
                        </div>
                      </div>
                    </div>
                  </td>
                  <td className="px-4 py-3.5 text-sm text-slate-500">{doc.folder}</td>
                  <td className="px-4 py-3.5 text-sm text-slate-600">{doc.employee}</td>
                  <td className="px-4 py-3.5 text-sm text-slate-400">{doc.size}</td>
                  <td className="px-4 py-3.5 text-sm text-slate-400">{doc.modified}</td>
                  <td className="px-4 py-3.5">
                    <div className="flex items-center gap-1 justify-end">
                      <button className="p-1.5 rounded-lg hover:bg-slate-100 text-slate-400" title="Ansehen">
                        <Eye className="w-3.5 h-3.5" />
                      </button>
                      <button className="p-1.5 rounded-lg hover:bg-slate-100 text-slate-400" title="Herunterladen">
                        <Download className="w-3.5 h-3.5" />
                      </button>
                      <button className="p-1.5 rounded-lg hover:bg-slate-100 text-slate-400" title="Teilen">
                        <Share2 className="w-3.5 h-3.5" />
                      </button>
                      <button className="p-1.5 rounded-lg hover:bg-slate-100 text-slate-400" title="Mehr">
                        <MoreHorizontal className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Upload drop zone */}
      <div className="mt-6 border-2 border-dashed border-slate-200 hover:border-indigo-300 rounded-2xl p-10 text-center transition-colors cursor-pointer">
        <Upload className="w-8 h-8 text-slate-300 mx-auto mb-3" />
        <p className="text-sm font-medium text-slate-500">Dateien hierher ziehen oder <span className="text-indigo-600">klicken zum Hochladen</span></p>
        <p className="text-xs text-slate-400 mt-1">PDF, DOCX, XLSX – max. 25 MB</p>
      </div>
    </div>
  );
}

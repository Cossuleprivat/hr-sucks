import AppSidebar from "@/components/AppSidebar";
import { AppProvider } from "@/contexts/AppContext";

export default function AppLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <AppProvider>
      <div className="flex min-h-screen bg-slate-50">
        <AppSidebar />
        <main className="flex-1 overflow-auto">{children}</main>
      </div>
    </AppProvider>
  );
}

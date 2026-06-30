import Header from './_components/Header';
import Sidebar from './_components/Sidebar';
import EditModeProvider from './generate/_contexts/EditModeProvider';

export default function DashboardLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <div className="grid grid-cols-[auto_1fr]">
      <EditModeProvider>
        <Sidebar />
        <div className="flex flex-col">
          <Header />
          <main className="min-h-[calc(100dvh-2rem)] bg-slate-100">
            {children}
          </main>
        </div>
      </EditModeProvider>
    </div>
  );
}

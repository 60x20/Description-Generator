import Header from '@/components/dashboard/Header';
import Sidebar from '@/components/dashboard/Sidebar';

export default function DashboardLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <div className="grid grid-cols-6">
      <Sidebar className="col-span-2 md:col-span-1" />
      <div className="col-span-4 flex flex-col md:col-span-5">
        <Header />
        <main className="min-h-[calc(100dvh-2rem)] bg-slate-100">
          {children}
        </main>
      </div>
    </div>
  );
}

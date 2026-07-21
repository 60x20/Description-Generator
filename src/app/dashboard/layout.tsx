import { Separator } from '@/components/ui/separator';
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
        <div className="grid min-h-dvh grid-rows-[auto_auto_1fr]">
          <Header />
          <Separator />
          <main>{children}</main>
        </div>
      </EditModeProvider>
    </div>
  );
}

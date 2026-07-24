import { Separator } from '@/components/ui/separator';
import Header from './_components/Header';
import Sidebar from './_components/Sidebar';
import EditModeProvider from './generate/_contexts/EditModeProvider';
import { cookies } from 'next/headers';

export default async function DashboardLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const cookieStore = await cookies();
  const editModeCookie = cookieStore.get('editMode')?.value;

  return (
    <div className="relative md:grid md:grid-cols-[auto_1fr]">
      <EditModeProvider editModeCookie={editModeCookie}>
        {/* Sidebar is absolute in small screen to avoid taking up too much space */}
        <Sidebar className="absolute z-10 h-full md:static" />
        <div className="ml-16 grid min-h-dvh grid-rows-[auto_auto_1fr] md:ml-0">
          <Header />
          <Separator />
          <main>{children}</main>
        </div>
      </EditModeProvider>
    </div>
  );
}

'use client';

import { cn } from '@/lib/utils';
import Image from 'next/image';
import Link from 'next/link';
import { usePathname } from 'next/navigation';

export default function Sidebar({ className }: { className?: string }) {
  const pathname = usePathname();

  const navItems = [
    { name: 'Generate', href: '/dashboard/generate' },
    { name: 'Presets', href: '/dashboard/presets' },
  ];

  /** @TODO add icons to items */
  return (
    <aside
      className={cn(
        'flex min-h-dvh flex-col gap-4 bg-slate-800 p-2',
        className,
      )}
    >
      {/** @TODO toggle sidebar */}
      <Link href="/dashboard" className="mb-4 w-fit">
        <Image
          src="/generate.svg"
          alt="icon"
          width={'32'}
          height={'32'}
        ></Image>
      </Link>
      {navItems.map((item) => {
        const isActive = pathname === item.href;
        return (
          <Link
            key={item.href}
            href={item.href}
            className={`rounded-md p-2 transition-colors ${
              isActive
                ? 'bg-blue-600 font-semibold text-white'
                : 'text-slate-300 hover:bg-slate-900'
            }`}
          >
            {item.name}
          </Link>
        );
      })}
      {/* <div className="hover:bg-slate-900">History</div> */}
    </aside>
  );
}

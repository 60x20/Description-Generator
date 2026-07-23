'use client';

import { cn } from '@/lib/utils';
import Image from 'next/image';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useState } from 'react';
import { Button } from '@/components/ui/button';
import {
  LucideCircleCheck,
  LucideCircleX,
  LucidePanelLeftClose,
  LucidePanelLeftOpen,
} from 'lucide-react';

import { useEditModeContext } from '@/app/dashboard/generate/_contexts/EditModeProvider';

export default function Sidebar({ className }: React.ComponentProps<'aside'>) {
  const pathname = usePathname();

  const { editMode, updateEditMode } = useEditModeContext();

  const [panelExpanded, setPanelExpanded] = useState(false);

  const navItems = [
    { name: 'Generate', href: '/dashboard/generate' },
    /** @TODO
     * { name: 'Presets', href: '/dashboard/presets' },
     */
  ];

  /** @TODO add icons to items */
  return (
    <aside
      className={cn(
        'flex min-h-dvh flex-col justify-between bg-slate-800 p-2 transition-all duration-300',
        panelExpanded ? 'w-48' : 'w-16',
        className,
      )}
    >
      <div className="flex flex-col gap-4">
        <Link href="/dashboard" className="mb-4 w-fit">
          <Image
            src="/generate.svg"
            alt="icon"
            width={'32'}
            height={'32'}
          ></Image>
        </Link>
        <Button
          className="w-fit"
          onClick={() => {
            setPanelExpanded(!panelExpanded);
          }}
        >
          {panelExpanded ? <LucidePanelLeftClose /> : <LucidePanelLeftOpen />}
        </Button>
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
              {panelExpanded ? item.name : item.name[0]}
            </Link>
          );
        })}
      </div>
      {/* settings */}
      {panelExpanded && (
        <div className="flex flex-col gap-4">
          <Button
            onClick={() => {
              updateEditMode(!editMode);
            }}
          >
            Edit mode{' '}
            {editMode ? (
              <LucideCircleCheck className="text-green-700" />
            ) : (
              <LucideCircleX className="text-red-700" />
            )}
          </Button>
        </div>
      )}
      {/* <div className="hover:bg-slate-900">History</div> */}
    </aside>
  );
}

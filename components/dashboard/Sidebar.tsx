import { cn } from '@/lib/utils';
import Image from 'next/image';
import Link from 'next/link';

export default function Sidebar({ className }: { className?: string }) {
  /** @TODO add icons to items */
  return (
    <aside
      className={cn(
        'flex min-h-dvh flex-col gap-4 bg-slate-800 p-2 text-white',
        className,
      )}
    >
      {/** @TODO toggle sidebar */}
      <div className="mb-4">
        <Link href="/dashboard">
          <Image
            src="/generate.svg"
            alt="icon"
            width={'32'}
            height={'32'}
          ></Image>
        </Link>
      </div>
      <Link href="/dashboard/generate" className="hover:bg-slate-900">
        Generate
      </Link>
      <Link href="/dashboard/presets" className="hover:bg-slate-900">
        Presets
      </Link>
      <div className="hover:bg-slate-900">History</div>
    </aside>
  );
}

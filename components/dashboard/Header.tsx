import { CircleUserRound, Globe } from 'lucide-react';

export default function Header() {
  return (
    <header className="flex h-8 flex-row-reverse gap-4 p-1">
      <span>
        <CircleUserRound />
      </span>
      <span>
        <Globe />
      </span>
    </header>
  );
}

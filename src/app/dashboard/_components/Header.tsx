import { ThemeToggle } from '@/components/ThemeToggle';
import { Button } from '@/components/ui/button';
import { LogoutLink } from '@kinde-oss/kinde-auth-nextjs';
import { getKindeServerSession } from '@kinde-oss/kinde-auth-nextjs/server';
import { CircleUserRound } from 'lucide-react';
import Image from 'next/image';

export default async function Header() {
  const { getUser } = getKindeServerSession();
  const user = await getUser();

  return (
    <header className="flex flex-row-reverse items-center gap-2 p-1">
      <Button asChild>
        <LogoutLink>Log out</LogoutLink>
      </Button>
      {user && user.picture ? (
        <Image
          src={user.picture}
          width={32}
          height={32}
          alt="user icon"
          className="rounded-full border-2"
          title={user.username ?? undefined}
        ></Image>
      ) : (
        <CircleUserRound />
      )}
      <ThemeToggle variant={'outline'} />
    </header>
  );
}

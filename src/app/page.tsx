import {
  RegisterLink,
  LoginLink,
} from '@kinde-oss/kinde-auth-nextjs/components';

import { Button } from '@/components/ui/button';
import Image from 'next/image';
import { ThemeToggle } from '@/components/ThemeToggle';
import { FaGithub } from 'react-icons/fa';
import Link from 'next/link';
import { Separator } from '@/components/ui/separator';
import { HowItWorks } from './_components/HowItWorks';

export default function Home() {
  return (
    <>
      <div className="flex min-h-dvh flex-col">
        <header className="flew-row flex items-center justify-between p-1 text-center">
          {/* left group */}
          <div className="flex flex-row items-center gap-4">
            <Image src="/generate.svg" width={32} height={32} alt="icon" />
          </div>
          {/* right group */}
          <div className="flex flex-row items-center gap-2">
            <Button asChild variant={'ghost'}>
              <Link href="/#how-it-works">How It Works</Link>
            </Button>
            <Button asChild>
              <LoginLink>Log in</LoginLink>
            </Button>
            <Button asChild>
              <RegisterLink>Sign up</RegisterLink>
            </Button>
          </div>
        </header>
        <Separator />
        <main className="flex grow flex-col gap-8 text-center">
          <h1 className="mt-8 text-3xl">
            Generate <b>Descriptions</b> and <b>Titles</b> for your Ads simply
            by selecting
          </h1>
          <section className="flew-row flex justify-center p-4">
            <div className="relative">
              {/* Glow Effect */}
              <div className="absolute -inset-1 rounded-2xl bg-linear-to-r from-indigo-500 to-purple-500 opacity-20 blur-xl" />
              <div className="relative rounded bg-gray-100 p-3 shadow-2xl">
                <Image
                  src="/dashboard_generate.png"
                  width={640}
                  height={360}
                  alt="Generation demo"
                />
              </div>
            </div>
          </section>
        </main>
      </div>
      <Separator />
      <HowItWorks />
      <footer className="flex flex-row justify-center gap-2 bg-black p-1">
        <Button asChild>
          <Link href={process.env.GITHUB_URL!} target="_blank">
            <FaGithub />
          </Link>
        </Button>
        <ThemeToggle />
      </footer>
    </>
  );
}

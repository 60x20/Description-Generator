import {
  RegisterLink,
  LoginLink,
} from '@kinde-oss/kinde-auth-nextjs/components';

import { Button } from '@/components/ui/button';
import Image from 'next/image';

export default function Home() {
  return (
    <>
      <div className="flex min-h-dvh flex-col">
        <header className="flew-row flex items-center justify-between bg-white p-1 text-center text-black">
          {/* left group */}
          <div className="flex flex-row items-center gap-4">
            <Image src="/generate.svg" width={32} height={32} alt="icon" />
          </div>
          {/* right group */}
          <div className="flex flex-row items-center gap-2">
            <span>how it works</span>
            <Button asChild>
              <LoginLink>Log in</LoginLink>
            </Button>
            <Button asChild>
              <RegisterLink>Sign up</RegisterLink>
            </Button>
          </div>
        </header>
        <main className="flex grow flex-col bg-gray-200 text-center">
          <h1 className="mt-4 text-3xl">
            Generate <b>Descriptions</b> and <b>Titles</b> for your Ads simply
            by selecting
          </h1>
          <section>
            {/* <Image></Image> */}
          </section>
        </main>
      </div>
      <footer className="bg-black text-white">footer</footer>
    </>
  );
}

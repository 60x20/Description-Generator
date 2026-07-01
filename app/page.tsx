import { Button } from '@/components/ui/button';
import Image from 'next/image';
import Link from 'next/link';

export default function Home() {
  return (
    <>
      <header className="flew-row flex h-8 items-center justify-between bg-white p-1 text-center text-black">
        {/* left group */}
        <div className="flex flex-row items-center gap-4">
          <Image src="/generate.svg" width={32} height={32} alt="icon" />
        </div>
        {/* right group */}
        <div className="flex flex-row items-center gap-4">
          <span>how it works</span>
          <Button asChild>
            <Link href={'/sign-in'}>sign in</Link>
          </Button>
        </div>
      </header>
      <main className="flex min-h-[calc(100dvh-2rem)] flex-col bg-gray-200 text-center">
        <h1 className="mt-4 text-3xl">
          Generate <b>Descriptions</b> and <b>Titles</b> for your Ads simply by
          selecting
        </h1>
        <section>
          {/* <Image></Image> */}
        </section>
      </main>
      <footer className="bg-black text-white">footer</footer>
    </>
  );
}

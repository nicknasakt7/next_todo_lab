import { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { simulateLoading } from '../utils/simulation';

export const metadata: Metadata = {
  title: 'Home',
};

export default async function Home() {
  // throw new Error('Error');
  await simulateLoading(2);
  return (
    <main className="flex flex-col min-h-screen items-center justify-center gap-8">
      <Image src="/logo.png" alt="Basic Todo" width={120} height={120} />

      <h1 className="text-4xl font-medium">
        The best simple todo list for you. Join us!
      </h1>

      <Link
        href="/dashboard"
        className="px-4 py-3 rounded-md bg-gray-200 hover:bg-gray-300"
      >
        Get started
      </Link>
    </main>
  );
}

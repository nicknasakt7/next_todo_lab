import Image from 'next/image';
import Link from 'next/link';

export default function Header() {
  return (
    <header className="flex justify-between items-center px-10 py-6 bg-white shadow">
      <Link href={'/'}>
        <div className="flex items-center gap-6">
          <Image
            src="/logo.png"
            alt="Basic Todo"
            width={50}
            height={50}
            priority
            className="rounded-xl"
          />

          <h2 className="text-blue-500 font-semibold text-2xl">Basic Todo</h2>
        </div>
      </Link>

      <nav className="flex items-center gap-3">
        <Link
          href={'/dashboard'}
          className="hover:bg-gray-100 px-5 py-2.5 rounded-md"
        >
          Dashboard
        </Link>
        <Link
          href={'/todo'}
          className="hover:bg-gray-100 px-5 py-2.5 rounded-md "
        >
          Todo
        </Link>
      </nav>
    </header>
  );
}

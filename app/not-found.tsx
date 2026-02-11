import Link from 'next/link';

export default function NotFound() {
  return (
    <div>
      <div className="container-center">
        <div className="text-blue-500 text-8xl font-bold">404</div>
        <div className="text-xl font-bold">Page not found</div>
        <div className="text-sm text-gray-500">
          Sorry, we couldn&apos;t find the page you&apos;re looking for.
        </div>
        <Link
          href="/"
          className="bg-gray-300 rounded-md p-2 text-gray-500 text-sm"
        >
          Go Home
        </Link>
      </div>
    </div>
  );
}

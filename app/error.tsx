'use client';

import Link from 'next/link';

export default function Error() {
  return (
    <div>
      <div className="flex flex-col justify-center items-center min-h-screen gap-4">
        <div className="text-red-500 text-8xl font-bold">500</div>
        <div className="text-xl font-bold">Internal Server Error</div>
        <div className="text-sm text-gray-500">
          We apologize the inconvenience. Please try again later.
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

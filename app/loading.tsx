import { Loader } from 'lucide-react';
import Image from 'next/image';

export default function Loading() {
  return (
    <div className="flex flex-col justify-center items-center min-h-screen gap-4">
      <Image src="/logo.png" alt="logo" width={80} height={80}></Image>
      <Loader className="animate-spin text-blue-500 size-5" />
    </div>
  );
}

import Image from 'next/image';
import Link from 'next/link';

export default function Header() {
  return (
    <header className="sticky top-0 z-50 bg-[#001f3f] py-4 shadow-md">
      <div className="container mx-auto px-4 flex items-center justify-between">
        <Link href="/" className="flex items-center space-x-4">
          <Image
            src="/logo.png"
            alt="LessTaxi Logo"
            width={200}
            height={50}
            className="rounded"
            priority
          />
        </Link>
      </div>
    </header>
  );
}

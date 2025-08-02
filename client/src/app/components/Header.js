import Image from 'next/image';
import Link from 'next/link';

export default function Header() {
  return (
    <header className="bg-[#001f3f] py-6 shadow-md">
      <div className="container mx-auto flex items-center justify-between">
        <Link href="/" className="flex items-center space-x-4">
          <Image
            src="/logo.png" 
            alt="LessTaxi Logo"
            width={250}
            height={50}
            className="rounded"
            priority
          />
        </Link>
      </div>
    </header>
  );
}

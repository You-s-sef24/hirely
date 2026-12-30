import Image from "next/image";
import Link from "next/link";

export default function Navbar() {
  return (
    <nav className="flex items-center justify-between w-full h-16 border-b bg-white dark:bg-black dark:border-zinc-700 px-6">
      <Link href="/" className="flex items-center gap-2">
        <Image src="/logo" alt="Logo" width={40} height={40} />
        <h1 className="text-xl font-bold">Hirely</h1>
      </Link>
    </nav>
  );
}

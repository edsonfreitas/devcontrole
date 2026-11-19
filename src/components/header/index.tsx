import Link from "next/link";
import { FiUser, FiLogOut } from "react-icons/fi";
export function Header() {
  return (
    <header className="w-full flex items-center bg-gray-800 text-white px-2 py-4 h-20 shadow-sm">
      <div className="w-full flex items-center justify-between max-w-7xl mx-auto">
        <Link href="/" className="text-xl font-bold">
          <h1 className="text-2xl font-bold pl-1 hover:tracking-widest duration-300">
            <span className="text-green-500">DEV</span>-CONTROLE
          </h1>
        </Link>
        <div className="flex items-baseline gap-4">
          <Link href="/login">
            <FiUser size={26} color="#4b5563" />
          </Link>
          <button>
            <FiLogOut size={26} color="#4b5563" />
          </button>
        </div>
      </div>
    </header>
  );
}

"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { Menu, BadgeDollarSign } from "lucide-react"; // Importing the Menu and BadgeDollarSign icons

export default function Navbar() {
  const pathname = usePathname();
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const linkClasses = (path: string) =>
    `block px-4 py-2 rounded transition ${
      pathname === path
        ? "bg-blue-600 text-white"
        : "bg-gray-100 hover:bg-gray-200 text-gray-700"
    }`;

  return (
    <nav className="shadow-md bg-white">
      <div className="flex items-center justify-between px-6 py-3">
        <div className="flex items-center gap-2">
          <BadgeDollarSign className="w-6 h-6" /> 
          <h1 className="text-lg font-bold">Finance Tracker</h1>
        </div>
        <button
          className="md:hidden p-2 rounded bg-gray-100 hover:bg-gray-200"
          onClick={() => setIsMenuOpen((prev) => !prev)}
          aria-label="Toggle navigation menu"
        >
          <Menu className="w-6 h-6" />
        </button>
        <div className="hidden md:flex gap-3">
          <Link href="/dashboard" className={linkClasses("/dashboard")}>
            Dashboard
          </Link>
          <Link href="/transactions" className={linkClasses("/transactions")}>
            Transactions
          </Link>
          <Link href="/categories" className={linkClasses("/categories")}>
            Categories
          </Link>
          {/* <Link href="/reports" className={linkClasses("/reports")}>
            Reports
          </Link> */}{/* Reports page not implemented yet */}
        </div>
      </div>
      {isMenuOpen && (
        <div className="md:hidden flex flex-col gap-2 px-6 py-3 bg-gray-50">
          <Link href="/dashboard" className={linkClasses("/dashboard")}>
            Dashboard
          </Link>
          <Link href="/transactions" className={linkClasses("/transactions")}>
            Transactions
          </Link>
          <Link href="/categories" className={linkClasses("/categories")}>
            Categories
          </Link>
          <Link href="/reports" className={linkClasses("/reports")}>
            Reports
          </Link>
        </div>
      )}
    </nav>
  );
}
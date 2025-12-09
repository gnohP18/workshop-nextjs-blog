"use client";

import Link from "next/link";

export default function Header() {
  return (
    <header className="bg-white border-b">
      <div className="container mx-auto px-4 py-4 flex items-center justify-between">
        <div className="logo text-2xl font-semibold text-gray-900">
          <Link href="/" className="hover:opacity-90">
            Author
          </Link>
        </div>

        <nav className="hidden md:block" aria-label="Main navigation">
          <ul className="flex items-center space-x-6 text-sm text-gray-700">
            <li>
              <Link href="/" className="hover:text-gray-900">
                Home
              </Link>
            </li>
            <li className="group relative">
              <Link href="/category" className="hover:text-gray-900">
                Categories
              </Link>
            </li>
            <li className="group relative">
              <Link href="/blog" className="hover:text-gray-900">
                Blog
              </Link>
            </li>
            <li>
              <Link href="/style-guide" className="hover:text-gray-900">
                Styles
              </Link>
            </li>
            <li>
              <Link href="/about" className="hover:text-gray-900">
                About
              </Link>
            </li>
            <li>
              <Link href="/contact" className="hover:text-gray-900">
                Contact
              </Link>
            </li>
          </ul>
        </nav>

        <div className="flex items-center space-x-3">
          <form
            role="search"
            className="hidden md:flex items-center"
            action="#"
          >
            <input
              className="border rounded-md px-3 py-1 text-sm"
              placeholder="Type Your Keywords"
              name="s"
            />
            <button
              type="submit"
              className="ml-2 bg-indigo-600 text-white px-3 py-1 rounded text-sm"
            >
              Search
            </button>
          </form>

          <button
            className="md:hidden p-2 rounded bg-gray-100"
            aria-label="Open menu"
          >
            Menu
          </button>
        </div>
      </div>
    </header>
  );
}

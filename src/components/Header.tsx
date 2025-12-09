"use client";

import Link from "next/link";
import { useState } from "react";

export default function Header() {
  const [isSearchVisible, setIsSearchVisible] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <header className="short-header w-full relative z-500">
      <div className="gradient-block h-[4px] w-full bg-linear-to-r from-[#151515] to-[#333333]"></div>

      <div className="row header-content container mx-auto px-6 lg:px-12 h-[96px] flex items-center justify-between relative">
        <div className="logo uppercase text-[22px] font-bold tracking-[2px] leading-none">
          <Link href="/" className="text-black hover:text-[#cc005f] transition-colors">
            Author
          </Link>
        </div>

        <nav
          id="main-nav-wrap"
          className={`${
            isMenuOpen ? "block" : "hidden"
          } md:block absolute md:static top-full left-0 w-full md:w-auto bg-white md:bg-transparent shadow-md md:shadow-none p-6 md:p-0 z-100`}
        >
          <ul className="main-navigation sf-menu flex flex-col md:flex-row md:space-x-8 text-[13px] font-bold uppercase tracking-[1.5px] text-[#555555]">
            <li className="current">
              <Link href="/" className="block py-2 md:py-0 hover:text-black transition-colors">
                Home
              </Link>
            </li>
            <li className="has-children relative group">
              <Link href="/category" className="block py-2 md:py-0 hover:text-black transition-colors">
                Categories
              </Link>
              <ul className="sub-menu hidden group-hover:block absolute top-full left-0 bg-[#151515] text-white p-4 w-[180px] space-y-3 z-200 opacity-0 group-hover:opacity-100 transition-opacity duration-300 mt-4 rounded-b-sm">
                 <li><Link href="/category" className="block hover:text-[#cc005f]">Wordpress</Link></li>
                 <li><Link href="/category" className="block hover:text-[#cc005f]">HTML</Link></li>
                 <li><Link href="/category" className="block hover:text-[#cc005f]">Photography</Link></li>
                 <li><Link href="/category" className="block hover:text-[#cc005f]">UI</Link></li>
                 <li><Link href="/category" className="block hover:text-[#cc005f]">Mockups</Link></li>
                 <li><Link href="/category" className="block hover:text-[#cc005f]">Branding</Link></li>
              </ul>
            </li>
            <li className="has-children relative group">
              <Link href="/blog" className="block py-2 md:py-0 hover:text-black transition-colors">
                Blog
              </Link>
               <ul className="sub-menu hidden group-hover:block absolute top-full left-0 bg-[#151515] text-white p-4 w-[180px] space-y-3 z-200 opacity-0 group-hover:opacity-100 transition-opacity duration-300 mt-4 rounded-b-sm">
                 <li><Link href="/blog" className="block hover:text-[#cc005f]">Video Post</Link></li>
                 <li><Link href="/blog" className="block hover:text-[#cc005f]">Audio Post</Link></li>
                 <li><Link href="/blog" className="block hover:text-[#cc005f]">Gallery Post</Link></li>
                 <li><Link href="/blog" className="block hover:text-[#cc005f]">Standard Post</Link></li>
              </ul>
            </li>
            <li>
              <Link href="/style-guide" className="block py-2 md:py-0 hover:text-black transition-colors">
                Styles
              </Link>
            </li>
            <li>
              <Link href="/about" className="block py-2 md:py-0 hover:text-black transition-colors">
                About
              </Link>
            </li>
            <li>
              <Link href="/contact" className="block py-2 md:py-0 hover:text-black transition-colors">
                Contact
              </Link>
            </li>
            <li>
                 <Link href="/login" className="block py-2 md:py-0 hover:text-black transition-colors">
                    Login
                 </Link>
            </li>
            <li>
              <Link href="/admin" className="block py-2 md:py-0 hover:text-[#cc005f] transition-colors font-bold">
                 Admin
              </Link>
            </li>
          </ul>
        </nav>

        <div className="search-wrap">
           {isSearchVisible && (
            <div className="absolute top-0 right-0 w-full h-full bg-white flex items-center px-4 z-300">
                <form role="search" method="get" className="search-form w-full flex items-center" action="#">
					<label className="flex-1">
						<span className="sr-only">Search for:</span>
						<input type="search" className="search-field w-full border-none outline-none text-2xl font-serif placeholder-gray-400" placeholder="Type Your Keywords" name="s" title="Search for:" autoComplete="off" autoFocus />
					</label>
					<input type="submit" className="search-submit hidden" value="Search" />
				</form>
				<button onClick={() => setIsSearchVisible(false)} className="close-btn ml-4 text-sm uppercase font-bold tracking-widest hover:text-[#cc005f]">Close</button>
            </div>
           )}
        </div>

        <div className="triggers flex items-center space-x-6 ml-6">
          <button className="search-trigger text-lg hover:text-[#cc005f]" onClick={() => setIsSearchVisible(true)}>
            <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="11" cy="11" r="8"></circle><line x1="21" y1="21" x2="16.65" y2="16.65"></line></svg>
          </button>
          <button className="menu-toggle md:hidden text-sm font-bold uppercase tracking-widest hover:text-[#cc005f]" onClick={() => setIsMenuOpen(!isMenuOpen)}>
            <span>{isMenuOpen ? "Close" : "Menu"}</span>
          </button>
        </div>
      </div>
    </header>
  );
}

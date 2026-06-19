"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { Menu, X, Phone } from "lucide-react";

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  const navigation = [
    { name: "HOME", href: "/" },
    { name: "ABOUT US", href: "/about" },
    { name: "PRODUCTS", href: "/products" },
  ];

  return (
    <nav className="sticky top-0 z-50 bg-white/80 backdrop-blur-md border-b border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-20 items-center">
          
          {/* Logo & Company Name */}
          <div className="flex items-center gap-3">
            {/* Logo Wrapper */}
            <div className="flex-shrink-0 w-12 h-12 relative">
              <Image
                src="/6149979507146821104.png"
                alt="Deyon Lanka Logo"
                fill
                priority
                unoptimized={true}
                sizes="48px"
                className="object-contain"
              />
            </div>
            {/* Company Name */}
            <span className="text-lg font-bold text-slate-800 tracking-tight whitespace-nowrap hidden sm:block">
              Deyon Lanka Holdings Pvt Ltd
            </span>
          </div>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-8">
            {navigation.map((item) => (
              <Link
                key={item.name}
                href={item.href}
                className="text-brand-navy font-semibold hover:text-brand-emerald transition-colors"
              >
                {item.name}
              </Link>
            ))}
            <a
              href="tel:0777537538"
              className="flex items-center gap-2 bg-brand-emerald hover:bg-emerald-600 text-white px-5 py-2.5 rounded-lg font-bold transition-all shadow-md shadow-emerald-500/20"
            >
              <Phone size={18} />
              Hotline: 0777537538
            </a>
          </div>

          {/* Mobile Menu Button */}
          <div className="md:hidden flex items-center">
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="text-brand-navy p-2 focus:outline-none"
            >
              {isOpen ? <X size={28} /> : <Menu size={28} />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Drawer Navigation */}
      {isOpen && (
        <div className="md:hidden bg-white border-b border-slate-200 absolute w-full left-0 transition-all">
          <div className="px-4 pt-2 pb-6 space-y-3 shadow-lg">
            {navigation.map((item) => (
              <Link
                key={item.name}
                href={item.href}
                onClick={() => setIsOpen(false)}
                className="block text-brand-navy font-semibold hover:text-brand-emerald py-2 text-lg border-b border-slate-100"
              >
                {item.name}
              </Link>
            ))}
            <a
              href="tel:0777537538"
              className="flex items-center justify-center gap-2 bg-brand-emerald text-white px-5 py-3 rounded-lg font-bold w-full mt-4"
            >
              <Phone size={18} />
              Hotline: 0777537538
            </a>
          </div>
        </div>
      )}
    </nav>
  );
}
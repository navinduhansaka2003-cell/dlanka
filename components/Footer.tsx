import Link from "next/link";
import Image from "next/image";
import { MessageSquare, MapPin, Phone, Mail, Globe } from "lucide-react";

export default function Footer() {
  return (
    <footer className="bg-brand-navy text-slate-300 pt-16 pb-6 border-t-4 border-brand-emerald">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
        
        {/* Column 1: Brand Info */}
        <div className="space-y-4">
          <div className="relative w-48 h-16 bg-white p-2 rounded-lg">
            <Image
              src="/6149979507146821104.png"
              alt="Deyon Lanka Logo"
              fill
              unoptimized={true}
              className="object-contain p-1"
            />
          </div>
          <p className="text-sm leading-relaxed text-slate-400">
            Deyon Lanka Holdings (Pvt) Ltd is a trusted global industrial leader, specializing in high-grade raw materials, manufacturing machinery, and premium industrial packaging solutions.
          </p>
        </div>

        {/* Column 2: Navigation */}
        <div>
          <h3 className="text-white text-lg font-bold mb-4 tracking-wider">QUICK NAVIGATION</h3>
          <ul className="space-y-2.5">
            <li>
              <Link href="/" className="hover:text-brand-emerald transition-colors text-sm flex items-center gap-2">
                <span>›</span> HOME
              </Link>
            </li>
            <li>
              <Link href="/about" className="hover:text-brand-emerald transition-colors text-sm flex items-center gap-2">
                <span>›</span> ABOUT US
              </Link>
            </li>
            <li>
              <Link href="/products" className="hover:text-brand-emerald transition-colors text-sm flex items-center gap-2">
                <span>›</span> PRODUCTS
              </Link>
            </li>
          </ul>
        </div>

        {/* Column 3: Contacts */}
        <div>
          <h3 className="text-white text-lg font-bold mb-4 tracking-wider">LOGISTICS & CONTACTS</h3>
          <ul className="space-y-3 text-sm">
            <li className="flex items-start gap-2.5">
              <MapPin size={18} className="text-brand-emerald shrink-0 mt-0.5" />
              <span><strong>Head Office:</strong> Kelaniya</span>
            </li>
            <li className="flex items-start gap-2.5">
              <MapPin size={18} className="text-brand-emerald shrink-0 mt-0.5" />
              <span><strong>Warehouse:</strong> Ja-Ela</span>
            </li>
            <li className="flex items-center gap-2.5">
              <Phone size={18} className="text-brand-emerald" />
              <span><strong>Hotline:</strong> 0777537538</span>
            </li>
            <li className="flex items-center gap-2.5">
              <Mail size={18} className="text-brand-emerald" />
              <span className="break-all"><strong>Email:</strong> deyonlanka@outlook.com</span>
            </li>
            <li className="flex items-center gap-2.5">
              <Globe size={18} className="text-brand-emerald" />
              <span><strong>Web:</strong> www.deyonlanka.com</span>
            </li>
          </ul>
        </div>

        {/* Column 4: Quick Connect */}
        <div>
          <h3 className="text-white text-lg font-bold mb-4 tracking-wider">QUICK CONNECT</h3>
          <p className="text-sm text-slate-400 mb-4">Have urgent inquiries? Reach our sales desk instantly.</p>
          <a
            href="https://wa.me/94777537538"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center justify-center gap-2 bg-brand-emerald hover:bg-emerald-600 text-white font-bold py-3 px-4 rounded-lg transition-all shadow-lg shadow-emerald-500/10 w-full text-center"
          >
            <MessageSquare size={18} />
            Chat on WhatsApp
          </a>
        </div>
      </div>

      {/* Sub-Footer */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-12 pt-6 border-t border-slate-800 text-xs text-slate-500 flex flex-col sm:flex-row justify-between items-center gap-4">
        <p>© 2026 Deyon Lanka Holdings (Pvt) Ltd. All Rights Reserved.</p>
        <div className="flex gap-4">
          <Link href="#" className="hover:text-brand-emerald">Privacy Policy</Link>
          <Link href="#" className="hover:text-brand-emerald">Terms of Service</Link>
        </div>
      </div>
    </footer>
  );
}
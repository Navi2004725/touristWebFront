import { Link } from "react-router-dom";
import { FaFacebook, FaInstagram, FaTwitter } from "react-icons/fa";
import { IoLogoWhatsapp } from "react-icons/io";

export default function Footer() {
  return (
    <footer className="bg-slate-900 text-slate-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 md:py-16">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-10">
          <div className="md:col-span-2">
            <Link to="/" className="font-display text-2xl font-bold text-white">
              Ceylon <span className="text-brand-400">Sudda</span>
            </Link>
            <p className="mt-4 text-slate-400 leading-relaxed max-w-md">
              Your gateway to the pearl of the Indian Ocean. Discover breathtaking beaches, ancient temples, and warm hospitality across Sri Lanka.
            </p>
            <div className="flex gap-4 mt-6">
              <a href="https://wa.me/94769653219" target="_blank" rel="noopener noreferrer" className="p-2 rounded-full bg-slate-800 hover:bg-brand-600 text-white transition-colors" aria-label="WhatsApp">
                <IoLogoWhatsapp size={20} />
              </a>
              <a href="#" className="p-2 rounded-full bg-slate-800 hover:bg-brand-600 text-white transition-colors" aria-label="Facebook">
                <FaFacebook size={20} />
              </a>
              <a href="#" className="p-2 rounded-full bg-slate-800 hover:bg-brand-600 text-white transition-colors" aria-label="Instagram">
                <FaInstagram size={20} />
              </a>
              <a href="#" className="p-2 rounded-full bg-slate-800 hover:bg-brand-600 text-white transition-colors" aria-label="Twitter">
                <FaTwitter size={20} />
              </a>
            </div>
          </div>

          <div>
            <h3 className="text-white font-semibold mb-4">Explore</h3>
            <ul className="space-y-3">
              <li><Link to="/" className="hover:text-brand-400 transition-colors">Services</Link></li>
              <li><Link to="/accomodations" className="hover:text-brand-400 transition-colors">Hotels & Stays</Link></li>
              <li><Link to="/aboutUs" className="hover:text-brand-400 transition-colors">About Us</Link></li>
              <li><Link to="/contactUs" className="hover:text-brand-400 transition-colors">Contact</Link></li>
            </ul>
          </div>

          <div>
            <h3 className="text-white font-semibold mb-4">Contact</h3>
            <ul className="space-y-3 text-sm">
              <li>57/13, Galkanuwa Road</li>
              <li>Gorakana, Moratuwa</li>
              <li>Sri Lanka</li>
              <li className="pt-2">
                <a href="tel:+94765601923" className="hover:text-brand-400 transition-colors">+94 76 560 1923</a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 pt-8 border-t border-slate-800 flex flex-col sm:flex-row justify-between items-center gap-4 text-sm text-slate-500">
          <p>&copy; {new Date().getFullYear()} Ceylonese (Pvt) Ltd. All rights reserved.</p>
          <p>Crafted for travelers who love Sri Lanka</p>
        </div>
      </div>
    </footer>
  );
}

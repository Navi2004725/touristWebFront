import toast from "react-hot-toast";
import { Link, useNavigate } from "react-router-dom";
import { useEffect, useState } from "react";
import { HiMenu, HiX } from "react-icons/hi";
import Button from "./ui/Button";
import UserAvatar from "./userAvatar";

const navLinks = [
  { to: "/", label: "Home" },
  { to: "/accomodations", label: "Hotels" },
  { to: "/aboutUs", label: "About" },
  { to: "/contactUs", label: "Contact" },
];

export default function HeadersPage() {
  const navigate = useNavigate();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [isLoggedIn, setIsLoggedIn] = useState(!!localStorage.getItem("token"));

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const syncAuth = () => setIsLoggedIn(!!localStorage.getItem("token"));
    syncAuth();
    window.addEventListener("storage", syncAuth);
    return () => window.removeEventListener("storage", syncAuth);
  }, []);

  function handleLogout() {
    if (window.confirm("Do you want to logout?")) {
      localStorage.removeItem("token");
      setIsLoggedIn(false);
      toast.success("Logged out successfully");
      navigate("/login");
    }
  }

  return (
    <header className={`sticky top-0 z-50 transition-all duration-300 ${scrolled ? "bg-white/95 backdrop-blur-md shadow-sm" : "bg-white"}`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 md:h-18">
          <Link to="/" className="font-display text-xl md:text-2xl font-bold text-brand-800 shrink-0">
            Ceylon <span className="text-brand-500">Sudda</span>
          </Link>

          <nav className="hidden md:flex items-center gap-8">
            {navLinks.map(({ to, label }) => (
              <Link key={to} to={to} className="text-sm font-medium text-slate-600 hover:text-brand-600 transition-colors relative group">
                {label}
                <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-brand-500 transition-all group-hover:w-full" />
              </Link>
            ))}
          </nav>

          <div className="hidden md:flex items-center gap-3">
            {isLoggedIn ? (
              <>
                <UserAvatar size="md" editable />
                <Button variant="ghost" size="sm" onClick={handleLogout}>
                  Log Out
                </Button>
              </>
            ) : (
              <>
                <Link to="/login">
                  <Button variant="ghost" size="sm">Sign In</Button>
                </Link>
                <Link to="/register">
                  <Button variant="primary" size="sm">Register</Button>
                </Link>
              </>
            )}
          </div>

          <button className="md:hidden p-2 text-slate-600 cursor-pointer" onClick={() => setMobileOpen(!mobileOpen)} aria-label="Toggle menu">
            {mobileOpen ? <HiX size={24} /> : <HiMenu size={24} />}
          </button>
        </div>
      </div>

      {mobileOpen && (
        <div className="md:hidden border-t border-slate-100 bg-white px-4 py-4 space-y-3">
          {navLinks.map(({ to, label }) => (
            <Link key={to} to={to} onClick={() => setMobileOpen(false)} className="block py-2 text-slate-700 font-medium hover:text-brand-600">
              {label}
            </Link>
          ))}
          <div className="pt-3 border-t border-slate-100 flex flex-col gap-3">
            {isLoggedIn ? (
              <>
                <div className="flex items-center gap-3 py-1">
                  <UserAvatar size="lg" editable />
                  <span className="text-sm text-slate-600">Tap avatar to change</span>
                </div>
                <Button variant="ghost" size="sm" onClick={handleLogout} className="w-full">Log Out</Button>
              </>
            ) : (
              <>
                <Link to="/login" onClick={() => setMobileOpen(false)}><Button variant="ghost" size="sm" className="w-full">Sign In</Button></Link>
                <Link to="/register" onClick={() => setMobileOpen(false)}><Button variant="primary" size="sm" className="w-full">Register</Button></Link>
              </>
            )}
          </div>
        </div>
      )}
    </header>
  );
}

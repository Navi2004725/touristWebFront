import { Link, useLocation } from "react-router-dom";
import { MdLocalHotel, MdPlace } from "react-icons/md";
import { FaTrain, FaBookmark, FaSignOutAlt } from "react-icons/fa";
import { useNavigate } from "react-router-dom";
import toast from "react-hot-toast";

const navItems = [
  { to: "/admin/hotels", label: "Hotels", icon: MdLocalHotel },
  { to: "/admin/trains", label: "Trains", icon: FaTrain },
  { to: "/admin/destinations", label: "Destinations", icon: MdPlace },
  { to: "/admin/bookings", label: "Bookings", icon: FaBookmark },
];

export default function AdminSidebar({ mobileOpen, onClose }) {
  const location = useLocation();
  const navigate = useNavigate();

  function handleLogout() {
    if (window.confirm("Do you want to logout?")) {
      localStorage.removeItem("token");
      toast.success("Logged out successfully");
      navigate("/login");
    }
  }

  const sidebarContent = (
    <>
      <div className="p-6 border-b border-slate-100">
        <Link to="/admin/hotels" className="font-display text-xl font-bold text-brand-800">
          Ceylon <span className="text-brand-500">Admin</span>
        </Link>
        <p className="text-xs text-slate-500 mt-1">Management Dashboard</p>
      </div>

      <nav className="flex-1 p-4 space-y-1">
        {navItems.map(({ to, label, icon: Icon }) => {
          const active = location.pathname.startsWith(to);
          return (
            <Link
              key={to}
              to={to}
              onClick={onClose}
              className={`flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium transition-all ${
                active ? "bg-brand-50 text-brand-700 shadow-sm" : "text-slate-600 hover:bg-slate-50 hover:text-brand-700"
              }`}>
              <Icon className={`text-lg ${active ? "text-brand-600" : "text-slate-400"}`} />
              {label}
            </Link>
          );
        })}
      </nav>

      <div className="p-4 border-t border-slate-100 space-y-2">
        <Link to="/" className="flex items-center gap-3 px-4 py-2.5 rounded-xl text-sm text-slate-600 hover:bg-slate-50 transition-colors">
          View Client Site
        </Link>
        <button
          onClick={handleLogout}
          className="w-full flex items-center gap-3 px-4 py-2.5 rounded-xl text-sm text-red-600 hover:bg-red-50 transition-colors cursor-pointer">
          <FaSignOutAlt />
          Log Out
        </button>
      </div>
    </>
  );

  return (
    <>
      {mobileOpen && <div className="fixed inset-0 bg-black/40 z-40 lg:hidden" onClick={onClose} />}

      <aside className={`fixed lg:static inset-y-0 left-0 z-50 w-72 bg-white border-r border-slate-200 flex flex-col transform transition-transform duration-300 ${mobileOpen ? "translate-x-0" : "-translate-x-full lg:translate-x-0"}`}>
        {sidebarContent}
      </aside>
    </>
  );
}

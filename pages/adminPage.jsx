import { Route, Routes } from "react-router-dom";
import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import toast from "react-hot-toast";
import axios from "axios";
import { HiMenu } from "react-icons/hi";
import Loader from "./component/loader";
import AdminSidebar from "./component/adminSidebar";
import HotelsPage from "./admin/hotelsPage";
import HotelAdding from "./admin/hotelAdding";
import RoomAddingPage from "./admin/roomAdding";
import UpdataHotel from "./admin/updateHotel";
import RoomsPage from "./admin/roomsPage";
import RoomUpdate from "./admin/roomUpdate";
import ViewBookings from "./admin/viewBooking";
import ViewRoomBookings from "./admin/viewRoomBookings";

function PlaceholderPage({ title }) {
  return (
    <div className="flex flex-col items-center justify-center min-h-[60vh] text-center px-4">
      <div className="w-20 h-20 rounded-2xl bg-brand-50 flex items-center justify-center text-brand-400 text-3xl mb-4">🚧</div>
      <h2 className="font-display text-2xl font-bold text-slate-900">{title}</h2>
      <p className="text-slate-500 mt-2 max-w-sm">This section is coming soon. Hotel management is fully available now.</p>
    </div>
  );
}

export default function AdminPage() {
  const [isAdmin, setIsAdmin] = useState(false);
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const navigate = useNavigate();

  useEffect(() => {
    const token = localStorage.getItem("token");
    if (!token) {
      toast.error("Please login first");
      navigate("/login");
      return;
    }
    axios
      .get(import.meta.env.VITE_BACKEND_URL + "/user", { headers: { Authorization: `Bearer ${token}` } })
      .then((res) => {
        if (res.data.role === "admin") setIsAdmin(true);
        else {
          toast.error("Admin access required");
          navigate("/login");
        }
      })
      .catch(() => {
        toast.error("Authentication failed");
        navigate("/login");
      });
  }, [navigate]);

  if (!isAdmin) return <Loader message="Verifying admin access..." />;

  return (
    <div className="min-h-screen flex bg-slate-50">
      <AdminSidebar mobileOpen={sidebarOpen} onClose={() => setSidebarOpen(false)} />

      <div className="flex-1 flex flex-col min-w-0">
        <header className="lg:hidden sticky top-0 z-30 bg-white border-b border-slate-200 px-4 py-3 flex items-center gap-3">
          <button onClick={() => setSidebarOpen(true)} className="p-2 text-slate-600 cursor-pointer" aria-label="Open menu">
            <HiMenu size={24} />
          </button>
          <span className="font-display font-bold text-brand-800">Admin Panel</span>
        </header>

        <main className="flex-1 overflow-auto custom-scrollbar p-4 sm:p-6 lg:p-8">
          <Routes>
            <Route path="hotels" element={<HotelsPage />} />
            <Route path="rooms" element={<RoomsPage />} />
            <Route path="trains" element={<PlaceholderPage title="Train Management" />} />
            <Route path="destinations" element={<PlaceholderPage title="Destination Management" />} />
            <Route path="bookings/*" element={<ViewBookings />} />
            <Route path="/hotels/addHotels" element={<HotelAdding />} />
            <Route path="/rooms/addRooms" element={<RoomAddingPage />} />
            <Route path="/hotels/updateHotels" element={<UpdataHotel />} />
            <Route path="/rooms/updateRooms" element={<RoomUpdate />} />
            <Route path="/bookings/viewBookings" element={<ViewBookings />} />
            <Route path="/bookings/viewroomBookings" element={<ViewRoomBookings />} />
          </Routes>
        </main>
      </div>
    </div>
  );
}

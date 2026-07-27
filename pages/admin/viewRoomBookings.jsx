import axios from "axios";
import { useEffect, useState } from "react";
import toast from "react-hot-toast";
import { useNavigate } from "react-router-dom";
import Loader from "../component/loader";
import Button from "../component/ui/Button";
import { RiDeleteBin6Line } from "react-icons/ri";

export default function ViewRoomBookings() {
  const [bookings, setBookings] = useState([]);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  useEffect(() => {
    axios
      .get(import.meta.env.VITE_BACKEND_URL + "/booking/", { headers: { Authorization: `Bearer ${localStorage.getItem("token")}` } })
      .then((res) => {
        setBookings(res.data);
        setLoading(false);
      })
      .catch(() => {
        toast.error("Failed to fetch bookings");
        setLoading(false);
      });
  }, []);

  async function handleDelete(bookingId) {
    if (!window.confirm("Delete this booking?")) return;
    try {
      await axios.delete(import.meta.env.VITE_BACKEND_URL + `/booking/delete/${bookingId}`);
      toast.success("Booking deleted");
      setBookings((prev) => prev.filter((b) => b.bookingId !== bookingId));
    } catch {
      toast.error("Failed to delete booking");
    }
  }

  return (
    <div>
      <div className="mb-8">
        <button onClick={() => navigate("/admin/bookings")} className="text-sm text-brand-600 hover:text-brand-700 mb-1 cursor-pointer">
          &larr; Back to Bookings
        </button>
        <h1 className="font-display text-2xl md:text-3xl font-bold text-slate-900">Room Bookings</h1>
        <p className="text-slate-500 mt-1">{bookings.length} total bookings</p>
      </div>

      {loading ? (
        <Loader message="Loading bookings..." />
      ) : bookings.length === 0 ? (
        <div className="text-center py-16 bg-white rounded-2xl border border-slate-100">
          <p className="text-slate-500">No bookings yet.</p>
        </div>
      ) : (
        <div className="bg-white rounded-2xl border border-slate-100 shadow-sm overflow-hidden">
          <div className="overflow-x-auto custom-scrollbar">
            <table className="w-full text-sm">
              <thead>
                <tr className="bg-slate-50 border-b border-slate-100">
                  <th className="text-left px-5 py-3 font-semibold text-slate-600">ID</th>
                  <th className="text-left px-5 py-3 font-semibold text-slate-600">Guest</th>
                  <th className="text-left px-5 py-3 font-semibold text-slate-600 hidden sm:table-cell">Email</th>
                  <th className="text-left px-5 py-3 font-semibold text-slate-600 hidden md:table-cell">Phone</th>
                  <th className="text-left px-5 py-3 font-semibold text-slate-600">Date</th>
                  <th className="text-left px-5 py-3 font-semibold text-slate-600 hidden lg:table-cell">Hotel</th>
                  <th className="text-left px-5 py-3 font-semibold text-slate-600 hidden lg:table-cell">Room</th>
                  <th className="text-left px-5 py-3 font-semibold text-slate-600">Action</th>
                </tr>
              </thead>
              <tbody>
                {bookings.map((booking) => (
                  <tr key={booking.bookingId} className="border-b border-slate-50 hover:bg-slate-50/50 transition-colors">
                    <td className="px-5 py-4 font-mono text-xs text-slate-500">{booking.bookingId?.slice(0, 8)}...</td>
                    <td className="px-5 py-4 font-medium text-slate-900">{booking.name}</td>
                    <td className="px-5 py-4 text-slate-600 hidden sm:table-cell">{booking.email}</td>
                    <td className="px-5 py-4 text-slate-600 hidden md:table-cell">{booking.phoneNumber}</td>
                    <td className="px-5 py-4 text-slate-600">{booking.booked_date}</td>
                    <td className="px-5 py-4 text-slate-500 hidden lg:table-cell">{booking.hotelId}</td>
                    <td className="px-5 py-4 text-slate-500 hidden lg:table-cell">{booking.roomId}</td>
                    <td className="px-5 py-4">
                      <button
                        onClick={() => handleDelete(booking.bookingId)}
                        className="p-2 rounded-lg text-slate-400 hover:text-red-600 hover:bg-red-50 cursor-pointer"
                        title="Delete booking">
                        <RiDeleteBin6Line />
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </div>
  );
}

import axios from "axios";
import { useEffect, useState } from "react";
import toast from "react-hot-toast";
import { useLocation, useNavigate } from "react-router-dom";
import Loader from "../component/loader";
import RoomImagesView from "../component/roomImageView";
import { LiaRestroomSolid } from "react-icons/lia";
import { RiDeleteBin6Line } from "react-icons/ri";
import { FaEdit } from "react-icons/fa";
import Button from "../component/ui/Button";
import Badge from "../component/ui/Badge";

export default function RoomsPage() {
  const location = useLocation();
  const hotelId = location.state?.hotelId;
  const [rooms, setRooms] = useState([]);
  const [loading, setLoading] = useState(true);
  const [imagePageOpen, setImagePageOpen] = useState(false);
  const [selectedRoomImages, setSelectedRoomImages] = useState([]);
  const [selectedRoomId, setSelectedRoomId] = useState(null);
  const reloadTrigger = location.state?.reload;
  const navigate = useNavigate();

  useEffect(() => {
    if (!hotelId) return;
    setLoading(true);
    axios
      .get(import.meta.env.VITE_BACKEND_URL + `/rooms/hotel/${hotelId}`, {
        headers: { Authorization: `Bearer ${localStorage.getItem("token")}` },
      })
      .then((res) => {
        setRooms(res.data);
        setLoading(false);
      })
      .catch(() => {
        toast.error("Failed to fetch rooms");
        setLoading(false);
      });
  }, [hotelId, reloadTrigger]);

  if (!hotelId) {
    return (
      <div className="text-center py-16">
        <p className="text-slate-500">Select a hotel first.</p>
        <Button variant="primary" className="mt-4" onClick={() => navigate("/admin/hotels")}>
          Go to Hotels
        </Button>
      </div>
    );
  }

  async function handleDelete(roomId, e) {
    e.stopPropagation();
    if (!window.confirm("Delete this room?")) return;
    try {
      await axios.delete(import.meta.env.VITE_BACKEND_URL + `/rooms/delete/${roomId}`, {
        headers: { Authorization: `Bearer ${localStorage.getItem("token")}` },
      });
      toast.success("Room deleted");
      setRooms((prev) => prev.filter((r) => r.roomId !== roomId));
    } catch {
      toast.error("Failed to delete room");
    }
  }

  return (
    <div>
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-8">
        <div>
          <button onClick={() => navigate("/admin/hotels")} className="text-sm text-brand-600 hover:text-brand-700 mb-1 cursor-pointer">
            &larr; Back to Hotels
          </button>
          <h1 className="font-display text-2xl md:text-3xl font-bold text-slate-900">Rooms</h1>
          <p className="text-slate-500 mt-1">Hotel ID: {hotelId}</p>
        </div>
        <Button variant="primary" onClick={() => navigate("/admin/rooms/addRooms", { state: { hotelId } })}>
          <LiaRestroomSolid /> Add Room
        </Button>
      </div>

      {loading ? (
        <Loader message="Loading rooms..." />
      ) : rooms.length === 0 ? (
        <div className="text-center py-16 bg-white rounded-2xl border border-slate-100">
          <p className="text-slate-500">No rooms for this hotel yet.</p>
          <Button variant="primary" className="mt-4" onClick={() => navigate("/admin/rooms/addRooms", { state: { hotelId } })}>
            Add Room
          </Button>
        </div>
      ) : (
        <div className="bg-white rounded-2xl border border-slate-100 shadow-sm overflow-hidden">
          <div className="overflow-x-auto custom-scrollbar">
            <table className="w-full text-sm">
              <thead>
                <tr className="bg-slate-50 border-b border-slate-100">
                  <th className="text-left px-5 py-3 font-semibold text-slate-600">Room #</th>
                  <th className="text-left px-5 py-3 font-semibold text-slate-600">Type</th>
                  <th className="text-left px-5 py-3 font-semibold text-slate-600">Capacity</th>
                  <th className="text-left px-5 py-3 font-semibold text-slate-600">Price/Night</th>
                  <th className="text-left px-5 py-3 font-semibold text-slate-600 hidden md:table-cell">Description</th>
                  <th className="text-left px-5 py-3 font-semibold text-slate-600">Status</th>
                  <th className="text-left px-5 py-3 font-semibold text-slate-600">Actions</th>
                </tr>
              </thead>
              <tbody>
                {rooms.map((room) => (
                  <tr
                    key={room.roomId}
                    className="border-b border-slate-50 hover:bg-slate-50/50 cursor-pointer transition-colors"
                    onClick={() => {
                      setSelectedRoomId(room.roomId);
                      setSelectedRoomImages(room.roomImages || []);
                      setImagePageOpen(true);
                    }}>
                    <td className="px-5 py-4 font-medium text-slate-900">{room.roomNumber}</td>
                    <td className="px-5 py-4 capitalize text-slate-600">{room.roomType}</td>
                    <td className="px-5 py-4 text-slate-600">{room.capacity}</td>
                    <td className="px-5 py-4 text-slate-900 font-medium">LKR {room.pricePerNight?.toLocaleString()}</td>
                    <td className="px-5 py-4 text-slate-500 hidden md:table-cell max-w-[200px] truncate">{room.description}</td>
                    <td className="px-5 py-4">
                      <Badge variant={room.available ? "success" : "danger"}>{room.available ? "Available" : "Booked"}</Badge>
                    </td>
                    <td className="px-5 py-4">
                      <div className="flex gap-1">
                        <button
                          onClick={(e) => {
                            e.stopPropagation();
                            navigate("/admin/rooms/updateRooms", { state: { roomData: room, hotelId } });
                          }}
                          className="p-2 rounded-lg text-slate-400 hover:text-brand-600 hover:bg-brand-50 cursor-pointer">
                          <FaEdit />
                        </button>
                        <button onClick={(e) => handleDelete(room.roomId, e)} className="p-2 rounded-lg text-slate-400 hover:text-red-600 hover:bg-red-50 cursor-pointer">
                          <RiDeleteBin6Line />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {imagePageOpen && <RoomImagesView images={selectedRoomImages} onClose={() => setImagePageOpen(false)} roomId={selectedRoomId} />}
    </div>
  );
}

import axios from "axios";
import { useState } from "react";
import toast from "react-hot-toast";
import { useLocation, useNavigate } from "react-router-dom";
import Input from "../component/ui/Input";
import Textarea from "../component/ui/Textarea";
import Select from "../component/ui/Select";
import Button from "../component/ui/Button";

export default function RoomUpdate() {
  const location = useLocation();
  const roomData = location.state?.roomData;
  const hotelId = location.state?.hotelId;
  const navigate = useNavigate();

  const [roomNumber, setRoomNumber] = useState(roomData?.roomNumber || "");
  const [roomType, setRoomType] = useState(roomData?.roomType || "single");
  const [capacity, setCapacity] = useState(roomData?.capacity || 1);
  const [roomImages, setRoomImages] = useState(null);
  const [price, setPrice] = useState(roomData?.pricePerNight || 0);
  const [available, setAvailable] = useState(roomData?.available ?? true);
  const [roomDescription, setRoomDescription] = useState(roomData?.description || "");

  if (!roomData) {
    return (
      <div className="text-center py-16">
        <p className="text-slate-500">No room selected.</p>
        <Button variant="primary" className="mt-4" onClick={() => navigate("/admin/hotels")}>
          Back to Hotels
        </Button>
      </div>
    );
  }

  async function handleUpdate() {
    try {
      await axios.put(
        import.meta.env.VITE_BACKEND_URL + `/rooms/update/${roomData.roomId}`,
        {
          roomNumber,
          roomType,
          capacity,
          pricePerNight: price,
          available,
          description: roomDescription,
          hotel: { hotelId },
        },
        { headers: { Authorization: `Bearer ${localStorage.getItem("token")}` } },
      );
      toast.success("Room updated successfully");

      if (roomImages?.length > 0) {
        for (const file of Array.from(roomImages)) {
          const formData = new FormData();
          formData.append("file", file);
          await axios.post(import.meta.env.VITE_BACKEND_URL + `/rooms/${roomData.roomId}/uploadImage`, formData, {
            headers: { Authorization: `Bearer ${localStorage.getItem("token")}`, "Content-Type": "multipart/form-data" },
          });
        }
      }
      navigate("/admin/rooms", { state: { hotelId, reload: true } });
    } catch {
      toast.error("Failed to update room");
    }
  }

  return (
    <div>
      <div className="mb-8">
        <button onClick={() => navigate("/admin/rooms", { state: { hotelId } })} className="text-sm text-brand-600 hover:text-brand-700 mb-1 cursor-pointer">
          &larr; Back to Rooms
        </button>
        <h1 className="font-display text-2xl md:text-3xl font-bold text-slate-900">Update Room</h1>
      </div>

      <div className="max-w-2xl bg-white rounded-2xl border border-slate-100 shadow-sm p-6 md:p-8 space-y-5">
        <Input label="Room Number" id="roomNumber" value={roomNumber} onChange={(e) => setRoomNumber(e.target.value)} />

        <Select label="Room Type" id="roomType" value={roomType} onChange={(e) => setRoomType(e.target.value)}>
          <option value="single">Single</option>
          <option value="double">Double</option>
          <option value="suite">Suite</option>
          <option value="family">Family</option>
        </Select>

        <div>
          <label className="text-sm font-medium text-slate-700">Capacity: {capacity}</label>
          <input type="range" min={1} max={10} value={capacity} onChange={(e) => setCapacity(Number(e.target.value))} className="w-full mt-2 accent-brand-600" />
        </div>

        <Input label="Price Per Night (LKR)" id="price" type="number" value={price} onChange={(e) => setPrice(Number(e.target.value))} />

        <Select label="Availability" id="available" value={available ? "available" : "unavailable"} onChange={(e) => setAvailable(e.target.value === "available")}>
          <option value="available">Available</option>
          <option value="unavailable">Unavailable</option>
        </Select>

        <Textarea label="Description" id="description" value={roomDescription} onChange={(e) => setRoomDescription(e.target.value)} />

        <div>
          <label className="text-sm font-medium text-slate-700">Upload New Images</label>
          <input
            type="file"
            multiple
            accept="image/*"
            onChange={(e) => setRoomImages(e.target.files)}
            className="mt-1.5 w-full text-sm text-slate-500 file:mr-4 file:py-2 file:px-4 file:rounded-lg file:border-0 file:bg-brand-50 file:text-brand-700 file:font-medium hover:file:bg-brand-100"
          />
        </div>

        <Button variant="primary" size="lg" className="w-full" onClick={handleUpdate}>
          Save Changes
        </Button>
      </div>
    </div>
  );
}

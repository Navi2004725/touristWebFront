import { useState } from "react";
import toast from "react-hot-toast";
import { useLocation, useNavigate } from "react-router-dom";
import axios from "axios";
import Input from "../component/ui/Input";
import Textarea from "../component/ui/Textarea";
import Select from "../component/ui/Select";
import Button from "../component/ui/Button";

export default function RoomAddingPage() {
  const location = useLocation();
  const navigate = useNavigate();
  const hotelData = location.state?.hotelData;
  const hotelId = location.state?.hotelId;

  const [roomNumber, setRoomNumber] = useState("");
  const [roomType, setRoomType] = useState("single");
  const [capacity, setCapacity] = useState(1);
  const [roomImages, setRoomImages] = useState([]);
  const [price, setPrice] = useState(0);
  const [available, setAvailable] = useState(true);
  const [roomDescription, setRoomDescription] = useState("");

  const handleHotelAndRoomsSubmit = async () => {
    if (!hotelData) {
      toast.error("Hotel data missing");
      return;
    }
    try {
      const hotelPayload = {
        hotelName: hotelData.hotelName,
        hotelAddress: hotelData.hotelAddress,
        rating: hotelData.rating,
        email: hotelData.email,
        phone: hotelData.phone,
        description: hotelData.description,
        rooms: [{ roomNumber, roomType, capacity, pricePerNight: price, available, description: roomDescription, roomImages: [] }],
      };
      const hotelRes = await axios.post(import.meta.env.VITE_BACKEND_URL + "/hotels/create", hotelPayload, {
        headers: { Authorization: `Bearer ${localStorage.getItem("token")}` },
      });
      const createdHotel = hotelRes.data;
      const roomId = createdHotel.rooms[0].roomId;
      const newHotelId = createdHotel.hotelId;

      if (roomImages?.length > 0) {
        for (const file of Array.from(roomImages)) {
          const formData = new FormData();
          formData.append("file", file);
          await axios.post(import.meta.env.VITE_BACKEND_URL + `/rooms/${roomId}/uploadImage`, formData, {
            headers: { Authorization: `Bearer ${localStorage.getItem("token")}`, "Content-Type": "multipart/form-data" },
          });
        }
      }
      if (hotelData.Hotel_images?.length > 0) {
        for (const file of hotelData.Hotel_images) {
          const formData = new FormData();
          formData.append("file", file);
          await axios.post(import.meta.env.VITE_BACKEND_URL + `/hotels/${newHotelId}/uploadImage`, formData, {
            headers: { Authorization: `Bearer ${localStorage.getItem("token")}`, "Content-Type": "multipart/form-data" },
          });
        }
      }
      toast.success("Hotel and room added successfully!");
      navigate("/admin/hotels");
    } catch (err) {
      console.error(err);
      toast.error("Failed to add hotel and room.");
    }
  };

  async function handleRoomAdding() {
    if (!hotelId) {
      toast.error("Hotel ID required");
      return;
    }
    try {
      const res = await axios.post(
        import.meta.env.VITE_BACKEND_URL + "/rooms/create",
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

      const roomId = res.data.roomId;
      if (roomImages?.length > 0) {
        for (const file of Array.from(roomImages)) {
          const formData = new FormData();
          formData.append("file", file);
          await axios.post(import.meta.env.VITE_BACKEND_URL + `/rooms/${roomId}/uploadImage`, formData, {
            headers: { Authorization: `Bearer ${localStorage.getItem("token")}`, "Content-Type": "multipart/form-data" },
          });
        }
      }
      toast.success("Room added successfully");
      navigate("/admin/rooms", { state: { hotelId, reload: true } });
    } catch {
      toast.error("Room adding failed");
    }
  }

  return (
    <div>
      <div className="mb-8">
        <button onClick={() => navigate(hotelId ? "/admin/rooms" : "/admin/hotels")} className="text-sm text-brand-600 hover:text-brand-700 mb-1 cursor-pointer">
          &larr; Back
        </button>
        <h1 className="font-display text-2xl md:text-3xl font-bold text-slate-900">Add Room</h1>
        {hotelData && <p className="text-slate-500 mt-1">For new hotel: {hotelData.hotelName}</p>}
      </div>

      <div className="max-w-2xl bg-white rounded-2xl border border-slate-100 shadow-sm p-6 md:p-8 space-y-5">
        <Input label="Room Number" id="roomNumber" placeholder="e.g. 101" value={roomNumber} onChange={(e) => setRoomNumber(e.target.value)} />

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

        <Input label="Price Per Night (LKR)" id="price" type="number" placeholder="0" value={price || ""} onChange={(e) => setPrice(Number(e.target.value))} />

        <Select label="Availability" id="available" value={available ? "available" : "unavailable"} onChange={(e) => setAvailable(e.target.value === "available")}>
          <option value="available">Available</option>
          <option value="unavailable">Unavailable</option>
        </Select>

        <Textarea label="Description" id="description" placeholder="Room description..." value={roomDescription} onChange={(e) => setRoomDescription(e.target.value)} />

        <div>
          <label className="text-sm font-medium text-slate-700">Room Images</label>
          <input
            type="file"
            multiple
            accept="image/*"
            onChange={(e) => setRoomImages(e.target.files)}
            className="mt-1.5 w-full text-sm text-slate-500 file:mr-4 file:py-2 file:px-4 file:rounded-lg file:border-0 file:bg-brand-50 file:text-brand-700 file:font-medium hover:file:bg-brand-100"
          />
          {roomImages?.length > 0 && <p className="text-xs text-slate-500 mt-1">{roomImages.length} file(s) selected</p>}
        </div>

        <div className="flex flex-col sm:flex-row gap-3 pt-2">
          {hotelData && (
            <Button variant="primary" size="lg" className="flex-1" onClick={handleHotelAndRoomsSubmit}>
              Submit Hotel + Room
            </Button>
          )}
          <Button variant={hotelData ? "secondary" : "primary"} size="lg" className="flex-1" onClick={handleRoomAdding}>
            Add Room to Hotel
          </Button>
        </div>
      </div>
    </div>
  );
}

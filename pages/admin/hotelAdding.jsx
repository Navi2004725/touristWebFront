import { useState } from "react";
import DestinationPicker from "../component/locationSetter";
import { useNavigate } from "react-router-dom";
import Input from "../component/ui/Input";
import Textarea from "../component/ui/Textarea";
import Button from "../component/ui/Button";

export default function HotelAdding() {
  const [hotelName, setHotelName] = useState("");
  const [hotelAddress, setHotelAddress] = useState("");
  const [rating, setRating] = useState(0);
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [description, setDescription] = useState("");
  const [images, setImages] = useState(null);
  const navigate = useNavigate();

  function passDatatoRooms() {
    navigate("/admin/rooms/addRooms", {
      state: {
        hotelData: {
          hotelName, hotelAddress, rating, email, phone, description,
          Hotel_images: images ? Array.from(images) : [],
        },
      },
    });
  }

  return (
    <div>
      <div className="mb-8">
        <button onClick={() => navigate("/admin/hotels")} className="text-sm text-brand-600 hover:text-brand-700 mb-1 cursor-pointer">&larr; Back to Hotels</button>
        <h1 className="font-display text-2xl md:text-3xl font-bold text-slate-900">Add New Hotel</h1>
      </div>

      <div className="max-w-2xl bg-white rounded-2xl border border-slate-100 shadow-sm p-6 md:p-8 space-y-5">
        <Input label="Hotel Name" id="hotelName" placeholder="Enter hotel name" value={hotelName} onChange={(e) => setHotelName(e.target.value)} />
        <Input label="Hotel Address" id="hotelAddress" placeholder="Select on map below" value={hotelAddress} readOnly />
        <DestinationPicker onAddressSelect={setHotelAddress} />

        <div>
          <label className="text-sm font-medium text-slate-700">Rating (1–10): {rating}</label>
          <input type="range" min={1} max={10} step={0.1} value={rating} onChange={(e) => setRating(Number(e.target.value))} className="w-full mt-2 accent-brand-600" />
        </div>

        <Input label="Email" id="email" type="email" placeholder="hotel@example.com" value={email} onChange={(e) => setEmail(e.target.value)} />
        <Input label="Phone" id="phone" type="tel" placeholder="+94 XX XXX XXXX" value={phone} onChange={(e) => setPhone(e.target.value)} />
        <Textarea label="Description" id="description" placeholder="Describe the hotel..." value={description} onChange={(e) => setDescription(e.target.value)} />

        <div>
          <label className="text-sm font-medium text-slate-700">Hotel Images</label>
          <input type="file" multiple accept="image/*" onChange={(e) => setImages(e.target.files)} className="mt-1.5 w-full text-sm text-slate-500 file:mr-4 file:py-2 file:px-4 file:rounded-lg file:border-0 file:bg-brand-50 file:text-brand-700 file:font-medium hover:file:bg-brand-100" />
          {images?.length > 0 && <p className="text-xs text-slate-500 mt-1">{images.length} file(s) selected</p>}
        </div>

        <Button variant="primary" size="lg" className="w-full" onClick={passDatatoRooms}>Continue to Add Room</Button>
      </div>
    </div>
  );
}

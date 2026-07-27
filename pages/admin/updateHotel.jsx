import axios from "axios";
import { useLocation, useNavigate } from "react-router-dom";
import { useState } from "react";
import DestinationPicker from "../component/locationSetter";
import toast from "react-hot-toast";
import Input from "../component/ui/Input";
import Textarea from "../component/ui/Textarea";
import Button from "../component/ui/Button";

export default function UpdataHotel() {
  const Location = useLocation();
  const hotel = Location.state?.hotel;
  const navigate = useNavigate();

  const [hotelName, setHotelName] = useState(hotel?.hotelName || "");
  const [hotelAddress, setHotelAddress] = useState(hotel?.hotelAddress || "");
  const [rating, setRating] = useState(hotel?.rating || 0);
  const [email, setEmail] = useState(hotel?.email || "");
  const [phone, setPhone] = useState(hotel?.phone || "");
  const [description, setDescription] = useState(hotel?.description || "");
  const [images, setImages] = useState(null);

  if (!hotel) {
    return (
      <div className="text-center py-16">
        <p className="text-slate-500">No hotel selected.</p>
        <Button variant="primary" className="mt-4" onClick={() => navigate("/admin/hotels")}>
          Back to Hotels
        </Button>
      </div>
    );
  }

  async function handleUpdate() {
    try {
      await axios.put(
        import.meta.env.VITE_BACKEND_URL + `/hotels/update/${hotel.hotelId}`,
        {
          hotelName,
          hotelAddress,
          rating,
          email,
          phone,
          description,
        },
        { headers: { Authorization: `Bearer ${localStorage.getItem("token")}` } },
      );
      toast.success("Hotel updated successfully");

      if (images?.length > 0) {
        for (const file of Array.from(images)) {
          const formData = new FormData();
          formData.append("file", file);
          await axios.post(import.meta.env.VITE_BACKEND_URL + `/hotels/${hotel.hotelId}/uploadImage`, formData, {
            headers: { Authorization: `Bearer ${localStorage.getItem("token")}`, "Content-Type": "multipart/form-data" },
          });
        }
        toast.success("Images uploaded");
      }
      navigate("/admin/hotels");
    } catch {
      toast.error("Failed to update hotel");
    }
  }

  return (
    <div>
      <div className="mb-8">
        <button onClick={() => navigate("/admin/hotels")} className="text-sm text-brand-600 hover:text-brand-700 mb-1 cursor-pointer">
          &larr; Back to Hotels
        </button>
        <h1 className="font-display text-2xl md:text-3xl font-bold text-slate-900">Update Hotel</h1>
      </div>

      <div className="max-w-2xl bg-white rounded-2xl border border-slate-100 shadow-sm p-6 md:p-8 space-y-5">
        <Input label="Hotel Name" id="hotelName" value={hotelName} onChange={(e) => setHotelName(e.target.value)} />
        <Input label="Hotel Address" id="hotelAddress" value={hotelAddress} readOnly />
        <DestinationPicker onAddressSelect={setHotelAddress} />

        <div>
          <label className="text-sm font-medium text-slate-700">Rating: {rating}</label>
          <input type="range" min={1} max={10} step={0.1} value={rating} onChange={(e) => setRating(Number(e.target.value))} className="w-full mt-2 accent-brand-600" />
        </div>

        <Input label="Email" id="email" type="email" value={email} onChange={(e) => setEmail(e.target.value)} />
        <Input label="Phone" id="phone" type="tel" value={phone} onChange={(e) => setPhone(e.target.value)} />
        <Textarea label="Description" id="description" value={description} onChange={(e) => setDescription(e.target.value)} />

        <div>
          <label className="text-sm font-medium text-slate-700">Upload New Images</label>
          <input
            type="file"
            multiple
            accept="image/*"
            onChange={(e) => setImages(e.target.files)}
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

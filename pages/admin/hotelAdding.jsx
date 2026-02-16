import { useState } from "react";
import DestinationPicker from "../component/locationSetter";
import { useNavigate } from "react-router-dom";

export default function HotelAdding() {
  const [hotelName, setHotelName] = useState("");
  const [hotelAddress, setHotelAddress] = useState("");
  const [rating, setRating] = useState(0);
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [description, setDescription] = useState("");
  const [images, setImages] = useState(null); // FIX: Initialize as null instead of empty array
  const navigate = useNavigate();

  // FIX: Handle file input change properly
  const handleImagesChange = (e) => {
    setImages(e.target.files);
  };

  function passDatatoRooms() {
    const hotelData = {
      hotelName: hotelName,
      hotelAddress: hotelAddress,
      rating: rating,
      email: email,
      phone: phone,
      description: description,
      Hotel_images: images ? Array.from(images) : [], // FIX: Convert FileList to Array properly
    };
    navigate("/admin/rooms/addRooms", { state: { hotelData } });
  }

  return (
    <div className="w-full h-screen bg-red-400 overflow-auto">
      <div className="w-[50%] h-auto ml-[15%] mt-10 bg-white rounded-xl shadow-2xl flex flex-col p-6">
        <h1 className="font-bold text-center text-3xl">Hotel Adding Form</h1>

        <span>Enter hotel name</span>
        <input type="text" placeholder="Enter hotel name" onChange={(e) => setHotelName(e.target.value)} className="border p-2 mb-2" />

        <span>Enter hotel address</span>
        {/* This input will be auto-filled from DestinationPicker */}
        <input type="text" value={hotelAddress} placeholder="Select hotel address" readOnly className="border p-2 mb-2" />

        {/* Google Maps picker */}
        <DestinationPicker onAddressSelect={setHotelAddress} />

        <span>Enter hotel Rating (1-10)</span>
        <span>Selected Rating: {rating}</span>
        <input type="number" min={1} max={10} step={0.1} value={rating} onChange={(e) => setRating(Number(e.target.value))} className="border p-2 mb-2" />

        <span>Enter email address</span>
        <input type="email" placeholder="Enter email address" onChange={(e) => setEmail(e.target.value)} className="border p-2 mb-2" />

        <span>Enter Phone number</span>
        <input type="tel" placeholder="Enter phone number" onChange={(e) => setPhone(e.target.value)} className="border p-2 mb-2" />

        <span>Enter description</span>
        <textarea placeholder="Enter hotel description" onChange={(e) => setDescription(e.target.value)} className="border p-2 mb-2" />

        <span>Enter hotel images</span>
        <input type="file" multiple accept="image/*" onChange={handleImagesChange} className="border p-2 mb-2" />

        {/* Show selected files count */}
        {images && images.length > 0 && <span className="text-sm text-gray-600 mb-2">{images.length} file(s) selected</span>}

        <button
          className="bg-green-600 shadow-2xl text-white border border-green-900 mt-4 p-2 rounded-xl font-bold cursor-pointer hover:bg-white hover:text-green-600 hover:border-green-600"
          onClick={passDatatoRooms}>
          Go to next page
        </button>
      </div>
    </div>
  );
}

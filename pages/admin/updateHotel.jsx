import axios from "axios";
import { useLocation, useNavigate } from "react-router-dom";
import { useEffect, useState } from "react";
import DestinationPicker from "../component/locationSetter";
import toast from "react-hot-toast";

export default function UpdataHotel() {
  const Location = useLocation();
  const hotel = Location.state?.hotel;
  console.log(hotel);
  const [hotelName, setHotelName] = useState(hotel.hotelName);
  const [hotelAddress, setHotelAddress] = useState(hotel.hotelAddress);
  const [rating, setRating] = useState(hotel.rating);
  const [email, setEmail] = useState(hotel.email);
  const [phone, setPhone] = useState(hotel.phone);
  const [description, setDescription] = useState(hotel.description);
  const [images, setImages] = useState(null); // FIX: Initialize as null instead of empty array
  const navigate = useNavigate();

  async function handleUpdate() {
    await axios
      .put(
        "http://localhost:8080/hotels/update/" + hotel.hotelId,
        {
          hotelName: hotelName,
          hotelAddress: hotelAddress,
          rating: rating,
          email: email,
          phone: phone,
          description: description,
        },
        {
          headers: {
            Authorization: `Bearer ${localStorage.getItem("token")}`,
          },
        }
      )
      .then((res) => {
        toast.success("hotel updated successfully");
      })
      .catch((err) => {
        toast.error("error to update hotel");
        console.log(err);
      });

    // If you want to handle room images upload, move this logic outside the axios.put call
    if (images && images.length > 0) {
      const hotelImageArray = Array.from(images);
      let imageUploadSuccess = false;
      for (let i = 0; i < hotelImageArray.length; i++) {
        const formData = new FormData();
        formData.append("file", hotelImageArray[i]);
        try {
          const res = await axios.post(`http://localhost:8080/hotels/${hotel.hotelId}/uploadImage`, formData, {
            headers: {
              Authorization: `Bearer ${localStorage.getItem("token")}`,
              "Content-Type": "multipart/form-data",
            },
          });
          imageUploadSuccess = true;
          if (res.data && res.data.Hotel_images) {
            setImages(res.data.Hotel_images);
          }
        } catch (err) {
          toast.error("error to update hotel images");
          console.log(err);
        }
      }
      if (imageUploadSuccess) {
        toast.success("hotel images updated successfully");
      }
    }

    // Always navigate after all updates
    navigate("/admin/hotels");
  }

  const handleHotelImagesChange = (e) => {
    setImages(e.target.files);
  };
  return (
    <div className="w-full h-screen bg-red-400 overflow-auto">
      <div className="w-[50%] h-auto ml-[15%] mt-10 bg-white rounded-xl shadow-2xl flex flex-col p-6">
        <h1 className="font-bold text-center text-3xl">Hotel Updating Form</h1>

        <span>Enter updated hotel name</span>
        <input type="text" placeholder="Enter updated hotel name" value={hotelName} onChange={(e) => setHotelName(e.target.value)} className="border p-2 mb-2" />

        <span>Enter updated hotel address</span>
        {/* This input will be auto-filled from DestinationPicker */}
        <input type="text" value={hotelAddress} placeholder="Select updated hotel address" readOnly className="border p-2 mb-2" />

        {/* Google Maps picker */}
        <DestinationPicker onAddressSelect={setHotelAddress} />

        <span>Enter updated hotel Rating (1-10)</span>
        <span>Selected Rating: {rating}</span>
        <input type="number" min={1} max={10} step={0.1} value={rating} onChange={(e) => setRating(Number(e.target.value))} className="border p-2 mb-2" />

        <span>Enter updated email address</span>
        <input type="email" value={email} placeholder="Enter updated email address" onChange={(e) => setEmail(e.target.value)} className="border p-2 mb-2" />

        <span>Enter updated Phone number</span>
        <input type="tel" value={phone} placeholder="Enter updated phone number" onChange={(e) => setPhone(e.target.value)} className="border p-2 mb-2" />

        <span>Enter updated description</span>
        <textarea placeholder="Enter updated hotel description" value={description} onChange={(e) => setDescription(e.target.value)} className="border p-2 mb-2" />
        <span>Upload updated hotel Images</span>
        <input type="file" multiple accept="image/*" onChange={handleHotelImagesChange} className="border p-2 mb-2" />

        <button
          className="bg-green-600 shadow-2xl text-white border border-green-900 mt-4 p-2 rounded-xl font-bold cursor-pointer hover:bg-white hover:text-green-600 hover:border-green-600"
          onClick={handleUpdate}>
          Update Hotel
        </button>
      </div>
    </div>
  );
}

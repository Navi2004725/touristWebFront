import { useState } from "react";
import toast from "react-hot-toast";
import { useLocation, useNavigate } from "react-router-dom";
import axios from "axios";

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
    try {
      // 1️⃣ Prepare hotel + rooms JSON (without images)
      const hotelPayload = {
        hotelName: hotelData.hotelName,
        hotelAddress: hotelData.hotelAddress,
        rating: hotelData.rating,
        email: hotelData.email,
        phone: hotelData.phone,
        description: hotelData.description,
        rooms: [
          {
            roomNumber,
            roomType: roomType,
            capacity,
            pricePerNight: price,
            available,
            description: roomDescription,
            roomImages: [], // Add this line to match backend expectation
          },
        ],
      };

      // 2️⃣ Send hotel + room JSON
      const hotelRes = await axios.post("http://localhost:8080/hotels/create", hotelPayload, {
        headers: {
          Authorization: `Bearer ${localStorage.getItem("token")}`,
        },
      });

      const createdHotel = hotelRes.data;
      const roomId = createdHotel.rooms[0].roomId;
      const hotelId = createdHotel.hotelId;

      // 3️⃣ Upload room images - FIX: Convert FileList to Array and iterate properly
      if (roomImages && roomImages.length > 0) {
        const roomImageArray = Array.from(roomImages);
        for (let i = 0; i < roomImageArray.length; i++) {
          const formData = new FormData();
          formData.append("file", roomImageArray[i]);

          await axios.post(`http://localhost:8080/rooms/${roomId}/uploadImage`, formData, {
            headers: {
              Authorization: `Bearer ${localStorage.getItem("token")}`,
              "Content-Type": "multipart/form-data",
            },
          });
        }
      }

      // 4️⃣ Upload hotel images - FIX: Check if Hotel_images exists and convert properly
      if (hotelData.Hotel_images && hotelData.Hotel_images.length > 0) {
        for (let i = 0; i < hotelData.Hotel_images.length; i++) {
          const formData = new FormData();
          formData.append("file", hotelData.Hotel_images[i]);

          await axios.post(`http://localhost:8080/hotels/${hotelId}/uploadImage`, formData, {
            headers: {
              Authorization: `Bearer ${localStorage.getItem("token")}`,
              "Content-Type": "multipart/form-data",
            },
          });
        }
      }

      toast.success("Hotel, room, and images added successfully!");
      navigate("/admin/hotels");
    } catch (err) {
      console.error("Error details:", err);
      toast.error("Failed to add hotel, room, or images.");
    }
  };

  async function handleRoomAdding() {
    try {
      const res = await axios.post(
        "http://localhost:8080/rooms/create",
        {
          roomNumber,
          roomType,
          capacity,
          pricePerNight: price,
          available,
          description: roomDescription,
          hotel: { hotelId },
        },
        {
          headers: {
            Authorization: `Bearer ${localStorage.getItem("token")}`,
          },
        }
      );

      const roomId = res.data.roomId; // ✅ Now we have it
      console.log("Created Room:", res.data);

      toast.success("Room added successfully");

      // Upload images if any
      if (roomImages && roomImages.length > 0) {
        const roomImageArray = Array.from(roomImages);
        for (let i = 0; i < roomImageArray.length; i++) {
          const formData = new FormData();
          formData.append("file", roomImageArray[i]);

          await axios.post(`http://localhost:8080/rooms/${roomId}/uploadImage`, formData, {
            headers: {
              Authorization: `Bearer ${localStorage.getItem("token")}`,
              "Content-Type": "multipart/form-data",
            },
          });
        }
      }

      navigate("/admin/rooms", { state: { hotelId, reload: true } });
    } catch (err) {
      console.error(err);
      toast.error("Room adding failed");
    }
  }

  // FIX: Handle file input change properly
  const handleRoomImagesChange = (e) => {
    setRoomImages(e.target.files);
  };

  return (
    <div className="w-full h-screen bg-red-400 overflow-auto">
      <div className="w-[50%] h-auto ml-[15%] mt-10 bg-white rounded-xl shadow-2xl flex flex-col p-6">
        <h1 className="font-bold text-center text-3xl">Room Adding Form</h1>

        <span>Enter Room Number</span>
        <input type="text" placeholder="Enter room number" onChange={(e) => setRoomNumber(e.target.value)} className="border p-2 mb-2" />

        <span>Enter Room Type</span>
        <select value={roomType} onChange={(e) => setRoomType(e.target.value)} className="border p-2 mb-2">
          <option value="single">Single</option>
          <option value="double">Double</option>
          <option value="suite">Suite</option>
          <option value="family">Family</option>
        </select>

        <span>Enter Room Capacity (1-10)</span>
        <input type="range" min={1} max={10} step={1} value={capacity} onChange={(e) => setCapacity(Number(e.target.value))} className="border p-2 mb-2" />
        <span>Selected Capacity: {capacity}</span>

        <span>Enter Room Price</span>
        <input type="number" placeholder="Enter room price" onChange={(e) => setPrice(Number(e.target.value))} className="border p-2 mb-2" />

        <span>Room Availability</span>
        <select value={available ? "available" : "unavailable"} onChange={(e) => setAvailable(e.target.value === "available")} className="border p-2 mb-2">
          <option value="available">Available</option>
          <option value="unavailable">Unavailable</option>
        </select>

        <span>Enter Room Description</span>
        <textarea placeholder="Room description" onChange={(e) => setRoomDescription(e.target.value)} className="border p-2 mb-2" />

        <span>Upload Room Images</span>
        <input type="file" multiple accept="image/*" onChange={handleRoomImagesChange} className="border p-2 mb-2" />

        {/* Show selected files count */}
        {roomImages && roomImages.length > 0 && <span className="text-sm text-gray-600 mb-2">{roomImages.length} file(s) selected</span>}

        <span>
          Hotel ID: {"("}If you are newly creating a hotel no need to fill this{" )"}
        </span>
        <input type="number" value={hotelId} className="border p-2 mb-2" />
        <div className="flex ml-10 gap-10">
          <button
            className="bg-green-600 w-[200px] shadow-2xl text-white border border-green-900 mt-4 p-2 rounded-xl font-bold cursor-pointer hover:bg-white hover:text-green-600 hover:border-green-600"
            onClick={handleHotelAndRoomsSubmit}>
            Submit Hotel and Room
          </button>
          <button
            className="bg-blue-600 w-[200px] shadow-2xl text-white border border-blue-900 mt-4 p-2 rounded-xl font-bold cursor-pointer hover:bg-white hover:text-blue-600 hover:border-blue-600"
            onClick={handleRoomAdding}>
            Add a hotel room
          </button>
        </div>
      </div>
    </div>
  );
}

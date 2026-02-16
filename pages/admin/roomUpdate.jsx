import axios from "axios";
import { useState } from "react";
import toast from "react-hot-toast";
import { useLocation, useNavigate } from "react-router-dom";

export default function RoomUpdate() {
  const location = useLocation();
  const roomData = location.state?.roomData;
  const hotelId = location.state?.hotelId;
  const [roomNumber, setRoomNumber] = useState(roomData.roomNumber);
  const [roomType, setRoomType] = useState(roomData.roomType);
  const [capacity, setCapacity] = useState(roomData.capacity);
  const [roomImages, setRoomImages] = useState(null);
  const [price, setPrice] = useState(roomData.pricePerNight);
  const [available, setAvailable] = useState(roomData.available);
  const [roomDescription, setRoomDescription] = useState(roomData.description);
  const navigate = useNavigate();

  async function handleUpdate() {
    try {
      axios
        .put(
          "http://localhost:8080/rooms/update/" + roomData.roomId,
          {
            roomNumber,
            roomType,
            capacity,
            pricePerNight: price,
            available,
            description: roomDescription,
            hotel: { hotelId }, // if your backend expects it
          },
          {
            headers: {
              Authorization: `Bearer ${localStorage.getItem("token")}`,
            },
          }
        )
        .then((res) => {
          toast.success("Room updated successfully");
        });
      if (roomImages && roomImages.length > 0) {
        const roomImageArray = Array.from(roomImages);
        for (let i = 0; i < roomImageArray.length; i++) {
          const formData = new FormData();
          formData.append("file", roomImageArray[i]);
          try {
            const res = await axios.post(`http://localhost:8080/rooms/${roomData.roomId}/uploadImage`, formData, {
              headers: {
                Authorization: `Bearer ${localStorage.getItem("token")}`,
                "Content-Type": "multipart/form-data",
              },
            });
            if (res.data && res.data.roomImages) {
              setRoomImages(res.data.roomImages);
            }
          } catch (err) {
            toast.error("error to update hotel images");
            console.log(err);
          }
        }
      }
    } catch (err) {
      console.log((err) => {
        toast.error("Room updated unsucessful");
        console.log(err);
      });
    }

    navigate("/admin/rooms", { state: { hotelId, reload: true } });
  }
  const handleRoomImagesChange = (e) => {
    setRoomImages(e.target.files);
  };
  return (
    <div className="w-full h-screen bg-red-400 overflow-auto">
      <div className="w-[50%] h-auto ml-[15%] mt-10 bg-white rounded-xl shadow-2xl flex flex-col p-6">
        <h1 className="font-bold text-center text-3xl">Room Updating Form</h1>

        <span>Enter updated Room Number</span>
        <input type="text" placeholder="Enter room number" value={roomNumber} onChange={(e) => setRoomNumber(e.target.value)} className="border p-2 mb-2" />

        <span>Enter updated Room Type</span>
        <select value={roomType} onChange={(e) => setRoomType(e.target.value)} className="border p-2 mb-2">
          <option value="single">Single</option>
          <option value="double">Double</option>
          <option value="suite">Suite</option>
          <option value="family">Family</option>
        </select>

        <span>Enter updated Room Capacity (1-10)</span>
        <input type="range" min={1} max={10} step={1} value={capacity} onChange={(e) => setCapacity(Number(e.target.value))} className="border p-2 mb-2" />
        <span>Selected Capacity: {capacity}</span>

        <span>Enter updated Room Price</span>
        <input type="number" placeholder="Enter room price" value={price} onChange={(e) => setPrice(Number(e.target.value))} className="border p-2 mb-2" />

        <span>Room updated Availability</span>
        <select value={available ? "available" : "unavailable"} onChange={(e) => setAvailable(e.target.value === "available")} className="border p-2 mb-2">
          <option value="available">Available</option>
          <option value="unavailable">Unavailable</option>
        </select>

        <span>Enter updated Room Description</span>
        <textarea placeholder="Room description" value={roomDescription} onChange={(e) => setRoomDescription(e.target.value)} className="border p-2 mb-2" />

        <span>Upload updated Room Images</span>
        <input type="file" multiple accept="image/*" onChange={handleRoomImagesChange} className="border p-2 mb-2" />

        {/* Show selected files count */}
        {roomImages && roomImages.length > 0 && <span className="text-sm text-gray-600 mb-2">{roomImages.length} file(s) selected</span>}

        <span>Hotel ID:</span>
        <input type="number" value={hotelId} className="border p-2 mb-2" />

        <button
          className="bg-blue-600 w-[200px] shadow-2xl text-white border m-auto border-blue-900 mt-4 p-2 rounded-xl font-bold cursor-pointer hover:bg-white hover:text-blue-600 hover:border-blue-600"
          onClick={handleUpdate}>
          Update a hotel room
        </button>
      </div>
    </div>
  );
}

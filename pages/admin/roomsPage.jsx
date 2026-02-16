import axios from "axios";
import { useEffect, useState } from "react";
import toast from "react-hot-toast";
import { Link, useLocation, useNavigate } from "react-router-dom";
import Loader from "../component/loader";
import RoomImagesView from "../component/roomImageView";
import { LiaRestroomSolid } from "react-icons/lia";
import { RiDeleteBin6Line } from "react-icons/ri";
import { FaEdit } from "react-icons/fa";

export default function RoomsPage() {
  const location = useLocation();
  const hotelId = location.state?.hotelId;
  console.log(hotelId);
  const [rooms, setRooms] = useState([]);
  const [loading, setLoading] = useState(false);
  const [imagePageOpen, setImagePageOpen] = useState(false);
  const [selectedRoomImages, setSelectedRoomImages] = useState([]);
  const [selectedRoomId, setSelectedRoomId] = useState(null);
  const reloadTrigger = location.state?.reload;
  const navigate = useNavigate();

  useEffect(() => {
    if (!hotelId) return;
    axios
      .get("http://localhost:8080/rooms/hotel/" + hotelId, {
        headers: {
          Authorization: `Bearer ${localStorage.getItem("token")}`,
        },
      })
      .then((res) => {
        setRooms(res.data);
        setLoading(false);
      })
      .catch((err) => {
        console.log(err);
        toast.error("error to fetch tooms data");
        setLoading(false);
      });
  }, [hotelId, reloadTrigger]);

  if (loading) {
    return <Loader />;
  }

  async function handleDelete(roomId) {
    const confirmed = window.confirm("Are you sure you want to delete this hotel?");
    if (!confirmed) return;
    axios
      .delete("http://localhost:8080/rooms/delete/" + roomId, {
        headers: {
          Authorization: `Bearer ${localStorage.getItem("token")}`,
        },
      })
      .then((res) => {
        toast.success("room deleted sucessfully");
        setRooms((prev) => {
          return prev.filter((room) => room.roomId !== roomId);
        });
        setLoading(false);
      })
      .catch((err) => {
        toast.error("cannot delete rooms");
        console.log(err);
        setLoading(false);
      });
  }

  return (
    <div className="w-full min-h-screen bg-red-400">
      <table className="w-[60%] ml-[5%] mt-10 bg-white rounded-xl shadow-2xl border-2 absolute">
        <thead>
          <tr className="border text-lg gap-3 p-3">
            <th>Room Number</th>
            <th>Room Type</th>
            <th>Capacity</th>
            <th>Price Per Night</th>
            <th>Description</th>
            <th>Availability</th>
            <th className="w-[180px]">Actions</th> {/* 👈 new column */}
          </tr>
        </thead>
        <tbody>
          {rooms.map((room) => (
            <tr
              key={room.roomId}
              className="border text-center text-lg gap-3 p-3 hover:bg-gray-200"
              onClick={() => {
                setSelectedRoomId(room.roomId);
                setSelectedRoomImages(room.roomImages || []);
                setImagePageOpen(true);
              }}>
              <td>{room.roomNumber}</td>
              <td>{room.roomType}</td>
              <td>{room.capacity}</td>
              <td>{room.pricePerNight}</td>
              <td>{room.description}</td>
              <td className={room.available ? "bg-green-200" : "bg-red-200"}>{room.available ? "Yes" : "No"}</td>
              {/* Actions column */}
              <td className="flex justify-center gap-4">
                <button
                  className="bg-red-500 hover:bg-red-600 text-white p-3 rounded-full transition-colors duration-200"
                  onClick={(e) => {
                    e.stopPropagation(); // prevent row click
                    handleDelete(room.roomId);
                  }}>
                  <RiDeleteBin6Line />
                </button>
                <button
                  className="bg-blue-500 hover:bg-blue-600 text-white p-3 rounded-full transition-colors duration-200"
                  onClick={(e) => {
                    e.stopPropagation();
                    navigate("/admin/rooms/updateRooms", { state: { roomData: room, hotelId } });
                  }}>
                  <FaEdit />
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>

      {imagePageOpen && <RoomImagesView images={selectedRoomImages} onClose={() => setImagePageOpen(false)} roomId={selectedRoomId} />}
      <button
        className="flex gap-2 absolute mt-1 ml-[67%] text-white font-bold bg-black p-3 rounded-full hover:bg-white hover:text-black"
        onClick={() => {
          navigate("/admin/rooms/addRooms", { state: { hotelId } });
        }}>
        <LiaRestroomSolid /> Add Rooms
      </button>
    </div>
  );
}

import axios from "axios";
import { useEffect, useState } from "react";
import toast from "react-hot-toast";
import Loader from "../component/loader";
import { BsFillHouseAddFill } from "react-icons/bs";
import { useNavigate } from "react-router-dom";
import { RiDeleteBin6Line } from "react-icons/ri";
import { FaEdit } from "react-icons/fa";

export default function HotelsPage() {
  const [hotels, setHotels] = useState([]);
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();
  useEffect(() => {
    setLoading(true);
    axios
      .get("http://localhost:8080/hotels/")
      .then((res) => {
        setHotels(res.data);
        setLoading(false);
      })
      .catch((err) => {
        console.log(err);
        toast.error("error to fetch hotel data");
        setLoading(false);
      });
  }, []);

  async function deleteController(hotelId) {
    const confirmed = window.confirm("Are you sure you want to delete this hotel?");
    if (!confirmed) return;
    axios
      .delete("http://localhost:8080/hotels/delete/" + hotelId, {
        headers: {
          Authorization: `Bearer ${localStorage.getItem("token")}`,
        },
      })
      .then((res) => {
        toast.success("hotel deleted sucessfully");
        setHotels((prev) => {
          return prev.filter((hotel) => hotel.hotelId !== hotelId);
        });
      })
      .catch((err) => {
        toast.error("error to delete hotel");
        console.log(err);
        setLoading(false);
      });
  }

  return (
    <div className="w-full min-h-screen bg-red-400">
      {loading ? (
        <Loader />
      ) : (
        <div className="flex flex-col gap-6 relative pt-10">
          {hotels.map((hotel) => (
            <div
              className="bg-white w-[80%] rounded-xl shadow-2xl flex flex-col border-2 m-auto text-lg p-6 cursor-pointer  hover:border-red-600 hover:shadow-3xl"
              key={hotel.hotelId}
              onClick={() => {
                navigate("/admin/rooms", { state: { hotelId: hotel.hotelId } });
              }}>
              {hotel.images && hotel.images.length > 0 && (
                <img
                  src={`http://localhost:8080${encodeURI(hotel.images[hotel.images.length - 1].url)}`}
                  alt={hotel.hotelName}
                  className="w-[200px] h-[200px] ml-[50%] rounded-xl absolute border"
                />
              )}
              <div className="font-bold text-2xl mb-2">{hotel.hotelName}</div>
              <div className="mb-1">{hotel.hotelAddress}</div>
              <div className="mb-1">Rating: {hotel.rating}</div>
              <div className="mb-1">Email: {hotel.email}</div>
              <div className="mb-1">Phone: {hotel.phone}</div>
              <div className="mb-1">Rooms: {hotel.rooms.length}</div>
              <div className="mb-1 font-bold">{hotel.description}</div>
              <button
                className="ml-[80%] bg-white text-2xl text-red-600 shadow-2xl border border-red-600 hover:bg-red-600 hover:text-white hover:border-white absolute p-2 rounded-full"
                onClick={deleteController.bind(this, hotel.hotelId)}>
                <RiDeleteBin6Line />
              </button>
              <button
                className="ml-[80%] mt-20 bg-white text-2xl text-black shadow-2xl border border-black hover:bg-black hover:text-white hover:border-white absolute p-2 rounded-full"
                onClick={() =>
                  navigate("/admin/hotels/updateHotels", {
                    state: { hotel: hotel },
                  })
                }>
                <FaEdit />
              </button>
            </div>
          ))}
        </div>
      )}
      <button
        className="text-3xl relative ml-[80%] mt-3 p-3 bg-white rounded-full shadow-2xl hover:bg-red-500 hover:text-white"
        onClick={() => {
          navigate("/admin/hotels/addHotels");
        }}>
        <BsFillHouseAddFill />
      </button>
    </div>
  );
}

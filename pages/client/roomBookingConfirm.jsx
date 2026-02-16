import axios from "axios";
import { useEffect, useState } from "react";
import toast from "react-hot-toast";
import { useLocation, useNavigate } from "react-router-dom";
import Loader from "../component/loader";
import { CiSearch } from "react-icons/ci";
import { MdNavigateNext } from "react-icons/md";
import { IoLocationOutline } from "react-icons/io5";

export default function RoomBookingConfirmPage() {
  const location = useLocation();
  const hotelData = location.state?.hotel;
  const hotelId = hotelData.hotelId;
  const [hotelName, setHotelName] = useState(hotelData.hotelName);
  const [rooms, setRooms] = useState([]);
  const [loading, setLoading] = useState(true);
  const [typequery, setTypeQuery] = useState("");
  const navigate = useNavigate();
  const [currentImageIndex, setCurrentImageIndex] = useState({});
  const [currentHotelImageIndex, setCurrentHotelImageIndex] = useState(0);
  const [imageClicked, setImageClicked] = useState(false);

  useEffect(() => {
    const token = localStorage.getItem("token");
    if (!token) {
      navigate("/login");
      return;
    } else {
      if (loading) {
        if (typequery == "") {
          axios
            .get("http://localhost:8080/rooms/hotel/" + hotelId, {
              headers: {
                Authorization: `Bearer ${token}`,
              },
            })
            .then((res) => {
              setRooms(res.data);
              setLoading(false);
              toast.success("sucessfully fetched rooms");
            })
            .catch((err) => {
              setLoading(false);
              if (err.response && err.response.status === 403) {
                toast.error("Session expired or access forbidden. Please login again.");
                localStorage.removeItem("token"); // clear invalid token
                navigate("/login"); // redirect to login page
              } else {
                toast.error("Error loading rooms");
                console.log(err);
              }
            });
        } else {
          axios
            .get(`http://localhost:8080/rooms/search/${hotelId}/${typequery}`, {
              headers: { Authorization: `Bearer ${token}` },
            })

            .then((res) => {
              let filtered = res.data;
              setRooms(filtered);
              setLoading(false);
              toast.success("sucessfully fetched query rooms");
            })
            .catch((err) => {
              console.log(err);
              setLoading(false);
              toast.error("Error to load query rooms");
            });
        }
      }
    }
  }, [typequery, loading]);

  const handleNextImage = (roomId, images) => {
    if (!images || images.length === 0) return; // no images, do nothing

    setCurrentImageIndex((prev) => {
      const currentIndex = prev[roomId] || 0; // default 0
      const nextIndex = currentIndex + 1 < images.length ? currentIndex + 1 : 0; // loop around
      return { ...prev, [roomId]: nextIndex };
    });
  };

  function handleHotelImages(index) {
    setCurrentHotelImageIndex(index);
    setImageClicked(true);
  }

  return (
    <div className="w-full min-h-screen bg-gray-900 text-white">
      <div className="w-full h-[400px] bg-white mt-4">
        <span className="text-black text-3xl ml-0 font-bold italic">{hotelName}</span>
        <img src={`http://localhost:8080${encodeURI(hotelData.images[currentHotelImageIndex].url)}`} alt={hotelData.hotelName} className="w-[70%] h-[365px] ml-0" />
        <div className="flex flex-col w-[13%] h-[365px] absolute ml-[70%] bg-red-500 top-26 overflow-hidden">
          {hotelData.images && hotelData.images.length > 0 ? (
            hotelData.images.map((img, index) => (
              <img
                key={index}
                src={`http://localhost:8080${encodeURI(img.url)}`}
                alt={`Thumbnail ${index}`}
                className={`flex-1 object-cover cursor-pointer ${currentHotelImageIndex === index ? "border-4 border-black" : "border-transparent"}`}
                onClick={() => {
                  handleHotelImages(index);
                }}
              />
            ))
          ) : (
            <div>No extra images</div>
          )}
        </div>
        <div className="w-[250px] h-[400px] absolute right-2 top-17 bg-blue-500 text-white text-1xl ">
          <span className="mt-70 text-2xl absolute flex ml-2">
            <IoLocationOutline /> {hotelData.hotelAddress}
          </span>
        </div>
      </div>

      <div className="flex mt-8">
        <CiSearch className="text-xl text-white absolute ml-[47%]"></CiSearch>
        <input
          className="text-xl text-white text-center ml-[50%] rounded-2xl border-gray-400 bg-transparent"
          type="text"
          placeholder="Enter room type"
          value={typequery}
          onChange={(e) => {
            setTypeQuery(e.target.value);
            setLoading(true);
          }}
        />
      </div>

      {loading ? (
        <Loader></Loader>
      ) : (
        <div className="w-[70%] min-h-screen flex flex-col gap-5 m-auto">
          {rooms.map((room) => {
            return (
              <div key={room.roomId} className="w-full h-[200px] rounded-2xl shadow-2xl text-2xl bg-white text-black mt-15">
                {room.roomImages && room.roomImages.length > 0 ? (
                  <img
                    src={`http://localhost:8080${encodeURI(room.roomImages[currentImageIndex[room.roomId] || 0].url)}`}
                    alt={room.roomNumber}
                    className="w-[150px] h-[150px] bg-gray-200 flex ml-[55%] mt-5 absolute border"
                  />
                ) : (
                  <div className="w-[150px] h-[150px] bg-gray-200 flex ml-[55%] mt-5 absolute border">
                    <span>No Images</span>
                  </div>
                )}
                <button
                  onClick={() => handleNextImage(room.roomId, room.roomImages)}
                  className="absolute ml-[65%] mt-18 text-black  bg-gray-300 p-1 rounded-full hover:bg-gray-500">
                  <MdNavigateNext size={24} />
                </button>
                <span className="text-3xl  font-bold">{room.roomNumber}</span>
                <br />
                <span>
                  {"|"}
                  {room.roomType} {" | "}
                  {"LKR "}
                  {room.pricePerNight.toLocaleString("en-US", { minimumFractionDigits: 2 })}
                  {" (per night) |"}
                </span>
                <br />
                <span className="text-xl italic">{room.description}</span>
                <br />
                <span
                  className={
                    room.available
                      ? "bg-green-200 w-[300px] text-[20px] rounded-3xl px-[20px] absolute text-center"
                      : "bg-red-200 w-[300px] rounded-3xl text-[20px]  px-[15px] absolute text-center"
                  }>
                  {room.available ? "Room is Available" : "Room is not available"}
                </span>
                <button
                  className="w-[200px] flex absolute mt-12 ml-[35%] h-[32px] rounded-3xl justify-center bg-blue-600 shadow-2xl text-white hover:bg-blue-800 border-gray-500"
                  onClick={() => {
                    room.available > 0 ? navigate("/accomodations/form", { state: { room, hotelId } }) : toast.error("The room is already booked");
                  }}>
                  Book room
                </button>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}

import axios from "axios";
import { useEffect, useState } from "react";
import toast from "react-hot-toast";
import Loader from "../component/loader";
import { MdNavigateNext } from "react-icons/md";
import { CiSearch } from "react-icons/ci";
import { useNavigate } from "react-router-dom";

export default function RoomBookingPage() {
  const [hotels, setHotels] = useState([]);
  const [loading, setLoading] = useState(true);
  const [query, setQuery] = useState("");
  const [currentImageIndex, setCurrentImageIndex] = useState({});
  const navigate = useNavigate();

  useEffect(() => {
    if (loading) {
      if (query == "") {
        axios
          .get("http://localhost:8080/hotels/")
          .then((res) => {
            setHotels(res.data);
            toast.success("hotelc data fetched");
            setLoading(false);
          })
          .catch((err) => {
            console.log(err);
            setLoading(false);
            toast.error("Error to fetch the hotels");
          });
      } else {
        axios
          .get("http://localhost:8080/hotels/search/" + query)
          .then((response) => {
            setHotels(response.data);
            toast.success("query hotel fetched");
            setLoading(false);
          })
          .catch((err) => {
            console.log(err);
            toast.error("failed to load query hotel");
            setLoading(false);
          });
      }
    }
  }, [query, loading]);

  const handleNextImage = (hotelId, images) => {
    if (!images || images.length === 0) return; // no images, do nothing

    setCurrentImageIndex((prev) => {
      const currentIndex = prev[hotelId] || 0; // default 0
      const nextIndex = currentIndex + 1 < images.length ? currentIndex + 1 : 0; // loop around
      return { ...prev, [hotelId]: nextIndex };
    });
  };

  return (
    <div className="w-full min-h-screen bg-gray-900 text-white">
      <div className="flex text-2xl text-white">
        <CiSearch className="ml-[58%] font-extrabold mt-7 absolute"></CiSearch>
        <input
          type="text"
          className="rounded-3xl bg-transparent border-white text-2xl ml-[60%] mt-6"
          placeholder=" Enter your desired place"
          value={query}
          onChange={(e) => {
            setQuery(e.target.value);
            setLoading(true);
          }}
        />
      </div>

      {loading ? (
        <Loader></Loader>
      ) : (
        <div className="w-full min-h-screen flex flex-col gap-6 mt-15">
          {hotels.map((hotel) => {
            return (
              <div
                key={hotel.hotelId}
                className="flex flex-col text-xl gap-4 relative text-black w-[60%] h-[200px] bg-white shadow-2xl rounded-2xl m-auto  border-gray-400 border-2 hover:bg-gray-400 hover:text-white cursor-pointer"
                onClick={() => navigate("/accomodations/confirm", { state: { hotel: hotel } })}>
                {hotel.images && hotel.images.length > 0 ? (
                  <img
                    src={`http://localhost:8080${encodeURI(hotel.images[currentImageIndex[hotel.hotelId] || 0].url)}`}
                    alt={hotel.hotelName}
                    className="w-[150px] h-[150px] mt-5 ml-[77%] absolute"
                  />
                ) : (
                  <div className="w-full h-40 bg-gray-200 flex items-center justify-center">
                    <span>No Image</span>
                  </div>
                )}

                <button onClick={() => handleNextImage(hotel.hotelId, hotel.images)} className="absolute top-20 right-2 bg-gray-300 p-1 rounded-full">
                  <MdNavigateNext size={24} />
                </button>
                <span className="text-2xl font-bold">{hotel.hotelName}</span>
                <span>{hotel.hotelAddress}</span>
                <span>
                  {"★".repeat(Math.floor(hotel.rating))} {"☆".repeat(5 - Math.floor(hotel.rating))}
                </span>
                <span>{hotel.description}</span>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}

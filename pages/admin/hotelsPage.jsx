import axios from "axios";
import { useEffect, useState } from "react";
import toast from "react-hot-toast";
import Loader from "../component/loader";
import { BsFillHouseAddFill } from "react-icons/bs";
import { useNavigate } from "react-router-dom";
import { RiDeleteBin6Line } from "react-icons/ri";
import { FaEdit } from "react-icons/fa";
import { IoLocationOutline } from "react-icons/io5";
import Button from "../component/ui/Button";
import Badge from "../component/ui/Badge";
import StarRating from "../component/ui/StarRating";
import { resolveImageUrl } from "../component/safeImage";
import useHotelImages from "../component/useHotelImages";

export default function HotelsPage() {
  const [hotels, setHotels] = useState([]);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();
  const { getLatestHotelImage } = useHotelImages();

  useEffect(() => {
    axios
      .get(import.meta.env.VITE_BACKEND_URL + "/hotels/")
      .then((res) => {
        setHotels(res.data);
        setLoading(false);
      })
      .catch(() => {
        toast.error("Failed to fetch hotels");
        setLoading(false);
      });
  }, []);

  async function deleteController(hotelId, e) {
    e.stopPropagation();
    if (!window.confirm("Delete this hotel?")) return;
    try {
      await axios.delete(import.meta.env.VITE_BACKEND_URL + `/hotels/delete/${hotelId}`, {
        headers: { Authorization: `Bearer ${localStorage.getItem("token")}` },
      });
      toast.success("Hotel deleted");
      setHotels((prev) => prev.filter((h) => h.hotelId !== hotelId));
    } catch {
      toast.error("Failed to delete hotel");
    }
  }

  return (
    <div>
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-8">
        <div>
          <h1 className="font-display text-2xl md:text-3xl font-bold text-slate-900">Hotels</h1>
          <p className="text-slate-500 mt-1">Manage your hotel listings</p>
        </div>
        <Button variant="primary" onClick={() => navigate("/admin/hotels/addHotels")}>
          <BsFillHouseAddFill /> Add Hotel
        </Button>
      </div>

      {loading ? (
        <Loader message="Loading hotels..." />
      ) : hotels.length === 0 ? (
        <div className="text-center py-16 bg-white rounded-2xl border border-slate-100">
          <p className="text-slate-500">No hotels yet. Add your first hotel to get started.</p>
          <Button variant="primary" className="mt-4" onClick={() => navigate("/admin/hotels/addHotels")}>
            Add Hotel
          </Button>
        </div>
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
          {hotels.map((hotel) => {
            const hotelImage = getLatestHotelImage(hotel.hotelId);
            const imgUrl = hotelImage?.url ? resolveImageUrl(hotelImage.url) : null;
            return (
              <div
                key={hotel.hotelId}
                className="bg-white rounded-2xl border border-slate-100 shadow-sm overflow-hidden card-hover cursor-pointer group"
                onClick={() => navigate("/admin/rooms", { state: { hotelId: hotel.hotelId } })}>
                <div className="flex flex-col sm:flex-row">
                  <div className="sm:w-40 h-36 sm:h-auto shrink-0 bg-slate-100">
                    {imgUrl ? (
                      <img
                        src={imgUrl}
                        alt={hotel.hotelName}
                        className="w-full h-full object-cover"
                        onError={(e) => {
                          e.target.style.display = "none";
                        }}
                      />
                    ) : (
                      <div className="w-full h-full flex items-center justify-center text-slate-400 text-sm">No image</div>
                    )}
                  </div>
                  <div className="flex-1 p-5">
                    <div className="flex items-start justify-between gap-2">
                      <div>
                        <h3 className="font-semibold text-lg text-slate-900 group-hover:text-brand-700 transition-colors">{hotel.hotelName}</h3>
                        <p className="flex items-center gap-1 text-sm text-slate-500 mt-1">
                          <IoLocationOutline className="shrink-0" />
                          {hotel.hotelAddress}
                        </p>
                      </div>
                      <div className="flex gap-1 shrink-0">
                        <button
                          onClick={(e) => {
                            e.stopPropagation();
                            navigate("/admin/hotels/updateHotels", { state: { hotel } });
                          }}
                          className="p-2 rounded-lg text-slate-400 hover:text-brand-600 hover:bg-brand-50 transition-colors cursor-pointer">
                          <FaEdit />
                        </button>
                        <button
                          onClick={(e) => deleteController(hotel.hotelId, e)}
                          className="p-2 rounded-lg text-slate-400 hover:text-red-600 hover:bg-red-50 transition-colors cursor-pointer">
                          <RiDeleteBin6Line />
                        </button>
                      </div>
                    </div>
                    <div className="mt-3 flex flex-wrap items-center gap-2">
                      <StarRating rating={hotel.rating} size="sm" />
                      <Badge variant="info">{hotel.rooms?.length || 0} rooms</Badge>
                    </div>
                    <p className="mt-2 text-sm text-slate-600 line-clamp-2">{hotel.description}</p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}

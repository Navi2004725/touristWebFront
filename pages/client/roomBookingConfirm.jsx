import axios from "axios";
import { useEffect, useState } from "react";
import toast from "react-hot-toast";
import { useLocation, useNavigate } from "react-router-dom";
import Loader from "../component/loader";
import SafeImage, { resolveImageUrl } from "../component/safeImage";
import { MdNavigateNext, MdNavigateBefore } from "react-icons/md";
import { IoLocationOutline } from "react-icons/io5";
import PageHeader from "../component/ui/PageHeader";
import SearchInput from "../component/ui/SearchInput";
import Badge from "../component/ui/Badge";
import Button from "../component/ui/Button";
import StarRating from "../component/ui/StarRating";
import useHotelImages from "../component/useHotelImages";

export default function RoomBookingConfirmPage() {
  const location = useLocation();
  const hotelData = location.state?.hotel;
  const navigate = useNavigate();

  const [rooms, setRooms] = useState([]);
  const [loading, setLoading] = useState(true);
  const [typequery, setTypeQuery] = useState("");
  const [currentImageIndex, setCurrentImageIndex] = useState({});
  const [currentHotelImageIndex, setCurrentHotelImageIndex] = useState(0);
  const [brokenHotelImageUrls, setBrokenHotelImageUrls] = useState({});
  const [brokenRoomImageUrls, setBrokenRoomImageUrls] = useState({});
  const { getHotelImages } = useHotelImages();

  const hotelId = hotelData?.hotelId;

  const getRenderableImages = (images, brokenMap) =>
    (images || [])
      .map((image) => {
        const resolvedUrl = resolveImageUrl(image?.url);
        return resolvedUrl ? { ...image, resolvedUrl } : null;
      })
      .filter((image) => image && !brokenMap[image.url]);

  useEffect(() => {
    if (!hotelData) return;
    const token = localStorage.getItem("token");
    if (!token) {
      navigate("/login");
      return;
    }
    setLoading(true);
    const url = typequery === "" ? import.meta.env.VITE_BACKEND_URL + `/rooms/hotel/${hotelId}` : import.meta.env.VITE_BACKEND_URL + `/rooms/search/${hotelId}/${typequery}`;

    axios
      .get(url, { headers: { Authorization: `Bearer ${token}` } })
      .then((res) => {
        setRooms(res.data);
        setLoading(false);
      })
      .catch((err) => {
        setLoading(false);
        if (err.response?.status === 403) {
          toast.error("Session expired. Please login again.");
          localStorage.removeItem("token");
          navigate("/login");
        } else {
          toast.error("Error loading rooms");
        }
      });
  }, [typequery, hotelId, hotelData, navigate]);

  const handleNextImage = (roomId, images, direction, e) => {
    e?.stopPropagation();
    if (!images || images.length === 0) return;
    setCurrentImageIndex((prev) => {
      const currentIndex = prev[roomId] || 0;
      const nextIndex = direction === "next" ? (currentIndex + 1 < images.length ? currentIndex + 1 : 0) : currentIndex - 1 >= 0 ? currentIndex - 1 : images.length - 1;
      return { ...prev, [roomId]: nextIndex };
    });
  };

  if (!hotelData) {
    return (
      <div className="text-center py-20">
        <p className="text-slate-500">No hotel selected.</p>
        <Button variant="primary" className="mt-4" onClick={() => navigate("/accomodations")}>
          Back to Hotels
        </Button>
      </div>
    );
  }

  const hotelImages = getRenderableImages(getHotelImages(hotelId), brokenHotelImageUrls);
  const mainHotelImage = hotelImages.length > 0 ? hotelImages[currentHotelImageIndex % hotelImages.length] : null;

  return (
    <div>
      <PageHeader title={hotelData.hotelName} subtitle={hotelData.hotelAddress}>
        <StarRating rating={hotelData.rating} size="lg" />
      </PageHeader>

      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 -mt-6">
        <div className="bg-white rounded-2xl shadow-lg border border-slate-100 overflow-hidden">
          <div className="grid grid-cols-1 lg:grid-cols-4 gap-1">
            <div className="lg:col-span-3 relative h-64 md:h-80 lg:h-96 bg-slate-100">
              {mainHotelImage ? (
                <SafeImage
                  src={mainHotelImage.resolvedUrl}
                  alt={hotelData.hotelName}
                  className="w-full h-full object-cover"
                  fallbackClassName="w-full h-full bg-slate-200 flex items-center justify-center text-slate-400"
                  fallbackText="No hotel image"
                  onError={() => setBrokenHotelImageUrls((p) => ({ ...p, [mainHotelImage.url]: true }))}
                />
              ) : (
                <div className="w-full h-full bg-slate-200 flex items-center justify-center text-slate-400">No hotel image</div>
              )}
              {hotelImages.length > 1 && (
                <>
                  <button
                    onClick={() => setCurrentHotelImageIndex((i) => (i - 1 + hotelImages.length) % hotelImages.length)}
                    className="absolute left-3 top-1/2 -translate-y-1/2 p-2 rounded-full bg-white/90 shadow cursor-pointer">
                    <MdNavigateBefore size={24} />
                  </button>
                  <button
                    onClick={() => setCurrentHotelImageIndex((i) => (i + 1) % hotelImages.length)}
                    className="absolute right-3 top-1/2 -translate-y-1/2 p-2 rounded-full bg-white/90 shadow cursor-pointer">
                    <MdNavigateNext size={24} />
                  </button>
                </>
              )}
            </div>
            <div className="hidden lg:flex flex-col gap-1 max-h-96 overflow-hidden">
              {hotelImages.slice(0, 4).map((img, index) => (
                <button
                  key={`${img.url}-${index}`}
                  type="button"
                  onClick={() => setCurrentHotelImageIndex(index)}
                  className={`flex-1 overflow-hidden cursor-pointer ${currentHotelImageIndex === index ? "ring-2 ring-brand-500" : "opacity-80 hover:opacity-100"}`}>
                  <SafeImage
                    src={img.resolvedUrl}
                    alt=""
                    className="w-full h-full object-cover"
                    fallbackClassName="w-full h-full bg-slate-200"
                    fallbackText=""
                    onError={() => setBrokenHotelImageUrls((p) => ({ ...p, [img.url]: true }))}
                  />
                </button>
              ))}
            </div>
          </div>
          <div className="p-5 flex flex-wrap items-center gap-4 border-t border-slate-100">
            <p className="flex items-center gap-2 text-slate-600">
              <IoLocationOutline className="text-brand-600" />
              {hotelData.hotelAddress}
            </p>
            <p className="text-slate-600 text-sm flex-1">{hotelData.description}</p>
          </div>
        </div>
      </section>

      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-8">
          <h2 className="font-display text-2xl font-bold text-slate-900">Available Rooms</h2>
          <SearchInput placeholder="Filter by room type..." value={typequery} onChange={(e) => setTypeQuery(e.target.value)} className="max-w-sm" />
        </div>

        {loading ? (
          <Loader message="Loading rooms..." />
        ) : rooms.length === 0 ? (
          <p className="text-center text-slate-500 py-12">No rooms available for this hotel.</p>
        ) : (
          <div className="space-y-5">
            {rooms.map((room) => {
              const validRoomImages = getRenderableImages(room.roomImages, brokenRoomImageUrls);
              const currentRoomIndex = validRoomImages.length > 0 ? (currentImageIndex[room.roomId] || 0) % validRoomImages.length : 0;
              const currentRoomImage = validRoomImages[currentRoomIndex] || null;

              return (
                <div key={room.roomId} className="bg-white rounded-2xl border border-slate-100 shadow-sm overflow-hidden flex flex-col md:flex-row card-hover">
                  <div className="relative w-full md:w-64 h-48 md:h-auto shrink-0 bg-slate-100">
                    {currentRoomImage ? (
                      <SafeImage
                        src={currentRoomImage.resolvedUrl}
                        alt={room.roomNumber}
                        className="w-full h-full object-cover"
                        fallbackClassName="w-full h-full bg-slate-200 flex items-center justify-center"
                        fallbackText="No Images"
                        onError={() => setBrokenRoomImageUrls((p) => ({ ...p, [currentRoomImage.url]: true }))}
                      />
                    ) : (
                      <div className="w-full h-full bg-slate-200 flex items-center justify-center text-slate-400">No Images</div>
                    )}
                    {validRoomImages.length > 1 && (
                      <div className="absolute bottom-2 right-2 flex gap-1">
                        <button onClick={(e) => handleNextImage(room.roomId, validRoomImages, "prev", e)} className="p-1 rounded-full bg-white/90 shadow cursor-pointer">
                          <MdNavigateBefore size={18} />
                        </button>
                        <button onClick={(e) => handleNextImage(room.roomId, validRoomImages, "next", e)} className="p-1 rounded-full bg-white/90 shadow cursor-pointer">
                          <MdNavigateNext size={18} />
                        </button>
                      </div>
                    )}
                  </div>
                  <div className="flex-1 p-5 md:p-6 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
                    <div>
                      <div className="flex items-center gap-3 flex-wrap">
                        <h3 className="font-display text-xl font-bold text-slate-900">{room.roomNumber}</h3>
                        <Badge variant="neutral">{room.roomType}</Badge>
                        <Badge variant={room.available ? "success" : "danger"}>{room.available ? "Available" : "Booked"}</Badge>
                      </div>
                      <p className="mt-2 text-brand-700 font-semibold text-lg">
                        LKR {room.pricePerNight.toLocaleString("en-US", { minimumFractionDigits: 2 })} <span className="text-sm text-slate-500 font-normal">/ night</span>
                      </p>
                      <p className="mt-2 text-sm text-slate-600">{room.description}</p>
                    </div>
                    <Button
                      variant={room.available ? "primary" : "secondary"}
                      size="lg"
                      className="shrink-0"
                      disabled={!room.available}
                      onClick={() => (room.available ? navigate("/accomodations/form", { state: { room, hotelId } }) : toast.error("This room is already booked"))}>
                      Book Room
                    </Button>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </section>
    </div>
  );
}

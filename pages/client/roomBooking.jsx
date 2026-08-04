import axios from "axios";
import { useEffect, useState } from "react";
import toast from "react-hot-toast";
import Loader from "../component/loader";
import SafeImage, { resolveImageUrl } from "../component/safeImage";
import { MdNavigateNext, MdNavigateBefore } from "react-icons/md";
import { IoLocationOutline } from "react-icons/io5";
import { useNavigate } from "react-router-dom";
import PageHeader from "../component/ui/PageHeader";
import SearchInput from "../component/ui/SearchInput";
import StarRating from "../component/ui/StarRating";
import Badge from "../component/ui/Badge";
import useHotelImages from "../component/useHotelImages";

export default function RoomBookingPage() {
  const [hotels, setHotels] = useState([]);
  const [loading, setLoading] = useState(true);
  const [query, setQuery] = useState("");
  const [currentImageIndex, setCurrentImageIndex] = useState({});
  const [brokenHotelImageUrls, setBrokenHotelImageUrls] = useState({});
  const navigate = useNavigate();
  const { getHotelImages } = useHotelImages();

  const getRenderableImages = (images, brokenMap) =>
    (images || [])
      .map((image) => {
        const resolvedUrl = resolveImageUrl(image?.url);
        return resolvedUrl ? { ...image, resolvedUrl } : null;
      })
      .filter((image) => image && !brokenMap[image.url]);

  useEffect(() => {
    setLoading(true);
    const url = query === "" ? import.meta.env.VITE_BACKEND_URL + "/hotels/" : import.meta.env.VITE_BACKEND_URL + `/hotels/search/${query}`;
    axios
      .get(url)
      .then((res) => {
        setHotels(res.data);
        setLoading(false);
      })
      .catch((err) => {
        console.log(err);
        setLoading(false);
        toast.error("Failed to load hotels");
      });
  }, [query]);

  const handleNextImage = (hotelId, images, direction, e) => {
    e.stopPropagation();
    if (!images || images.length === 0) return;
    setCurrentImageIndex((prev) => {
      const currentIndex = prev[hotelId] || 0;
      const nextIndex = direction === "next" ? (currentIndex + 1 < images.length ? currentIndex + 1 : 0) : currentIndex - 1 >= 0 ? currentIndex - 1 : images.length - 1;
      return { ...prev, [hotelId]: nextIndex };
    });
  };

  const handleHotelImageError = (imageUrl) => {
    setBrokenHotelImageUrls((prev) => (prev[imageUrl] ? prev : { ...prev, [imageUrl]: true }));
  };

  return (
    <div>
      <PageHeader title="Find Your Perfect Stay" subtitle="Browse handpicked hotels across Sri Lanka">
        <SearchInput placeholder="Search by location or hotel name..." value={query} onChange={(e) => setQuery(e.target.value)} />
      </PageHeader>

      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        {loading ? (
          <Loader message="Finding the best stays for you..." />
        ) : hotels.length === 0 ? (
          <div className="text-center py-20">
            <p className="text-slate-500 text-lg">No hotels found. Try a different search.</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {hotels.map((hotel) => {
              const validImages = getRenderableImages(getHotelImages(hotel.hotelId), brokenHotelImageUrls);
              const currentIndex = validImages.length > 0 ? (currentImageIndex[hotel.hotelId] || 0) % validImages.length : 0;
              const currentImage = validImages[currentIndex] || null;

              return (
                <div
                  key={hotel.hotelId}
                  className="group bg-white rounded-2xl overflow-hidden shadow-md border border-slate-100 card-hover cursor-pointer"
                  onClick={() => navigate("/accomodations/confirm", { state: { hotel } })}>
                  <div className="relative h-52 bg-slate-100">
                    {currentImage ? (
                      <SafeImage
                        src={currentImage.resolvedUrl}
                        alt={hotel.hotelName}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                        fallbackClassName="w-full h-full bg-slate-200 flex items-center justify-center"
                        fallbackText="No image"
                        onError={() => handleHotelImageError(currentImage.url)}
                      />
                    ) : (
                      <div className="w-full h-full bg-slate-200 flex items-center justify-center text-slate-400">No Image</div>
                    )}

                    {validImages.length > 1 && (
                      <>
                        <button
                          onClick={(e) => handleNextImage(hotel.hotelId, validImages, "prev", e)}
                          className="absolute left-2 top-1/2 -translate-y-1/2 p-1.5 rounded-full bg-white/80 hover:bg-white shadow-sm opacity-0 group-hover:opacity-100 transition-opacity cursor-pointer">
                          <MdNavigateBefore size={20} />
                        </button>
                        <button
                          onClick={(e) => handleNextImage(hotel.hotelId, validImages, "next", e)}
                          className="absolute right-2 top-1/2 -translate-y-1/2 p-1.5 rounded-full bg-white/80 hover:bg-white shadow-sm opacity-0 group-hover:opacity-100 transition-opacity cursor-pointer">
                          <MdNavigateNext size={20} />
                        </button>
                      </>
                    )}

                    <div className="absolute top-3 right-3">
                      <Badge variant="info">{hotel.rooms?.length || 0} rooms</Badge>
                    </div>
                  </div>

                  <div className="p-5">
                    <h3 className="font-display text-xl font-bold text-slate-900 group-hover:text-brand-700 transition-colors">{hotel.hotelName}</h3>
                    <p className="flex items-center gap-1.5 text-sm text-slate-500 mt-1.5">
                      <IoLocationOutline className="shrink-0" />
                      <span className="truncate">{hotel.hotelAddress}</span>
                    </p>
                    <div className="mt-3 flex items-center justify-between">
                      <StarRating rating={hotel.rating} size="sm" />
                    </div>
                    <p className="mt-3 text-sm text-slate-600 line-clamp-2">{hotel.description}</p>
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

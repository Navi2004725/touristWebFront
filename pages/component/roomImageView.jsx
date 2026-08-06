import { GiCancel } from "react-icons/gi";
import { resolveImageUrl } from "./safeImage";
import { FaTrash } from "react-icons/fa";
import toast from "react-hot-toast";
import axios from "axios";
import { useEffect, useState } from "react";

export default function RoomImagesView({ images, onClose, roomId }) {
  const [visibleImages, setVisibleImages] = useState(images || []);

  useEffect(() => {
    setVisibleImages(images || []);
  }, [images]);

  const handleImageDelete = async (imageId, roomId) => {
    if (!window.confirm("Are you sure you want to delete this image?")) return;
    try {
      const res = await axios.delete(import.meta.env.VITE_BACKEND_URL + `/rooms/deleteRoomImage/${imageId}/${roomId}`, {
        headers: {
          Authorization: `Bearer ${localStorage.getItem("token")}`,
        },
      });

      if (res.status === 200) {
        toast.success("Image deleted successfully");
        setVisibleImages((prev) => prev.filter((img) => img.imageId !== imageId));
      } else {
        toast.error("Failed to delete image");
      }
    } catch (err) {
      console.error(err);
      toast.error("Failed to delete image");
    }
  };
  return (
    <div className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex justify-center items-center p-4" onClick={onClose}>
      <div className="w-full max-w-5xl max-h-[90vh] bg-white rounded-2xl shadow-2xl relative overflow-hidden" onClick={(e) => e.stopPropagation()}>
        <button
          className="absolute top-4 right-4 z-10 p-2 rounded-full bg-white/90 text-slate-600 hover:text-red-600 hover:bg-red-50 shadow transition-colors cursor-pointer"
          onClick={onClose}>
          <GiCancel size={20} />
        </button>

        <div className="p-6 border-b border-slate-100">
          <h2 className="font-display text-xl font-bold text-slate-900">Room Images</h2>
          <p className="text-sm text-slate-500 mt-0.5">{visibleImages.length} image(s)</p>
        </div>

        <div className="p-6 overflow-y-auto max-h-[calc(90vh-100px)] custom-scrollbar">
          {visibleImages.length > 0 ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {visibleImages.map((hotelImage, index) => {
                const src = resolveImageUrl(hotelImage.url);
                return (
                  <div key={`${roomId}-${index}`} className="relative group rounded-xl overflow-hidden shadow-sm border border-slate-100">
                    <img
                      src={src}
                      alt={`Room ${index + 1}`}
                      className="w-full aspect-[4/3] object-cover group-hover:scale-105 transition-transform duration-300"
                      onError={(e) => {
                        e.target.style.display = "none";
                      }}
                    />
                    <div className="absolute top-2 left-2 bg-black/60 text-white text-xs px-2 py-0.5 rounded-full">{index + 1}</div>
                    <div
                      className="absolute top-2 right-2  bg-red-50 hover:text-red-600 hover:bg-red-50 cursor-pointer text-xs px-2 py-0.5 rounded-full"
                      onClick={() => handleImageDelete(hotelImage.imageId, roomId)}>
                      <FaTrash />
                    </div>
                  </div>
                );
              })}
            </div>
          ) : (
            <div className="flex flex-col items-center justify-center py-16 text-slate-400">
              <p className="text-lg font-medium">No images available</p>
              <p className="text-sm mt-1">Upload images when editing this room.</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

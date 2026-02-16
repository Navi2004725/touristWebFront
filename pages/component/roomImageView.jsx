import { GiCancel } from "react-icons/gi";

export default function RoomImagesView({ images, onClose, roomId }) {
  return (
    <div className="w-full h-full bg-opacity-20 backdrop-blur-[5px] absolute top-0 left-0 flex justify-center items-center z-10">
      <div className="w-[85%] max-w-6xl h-[90%] bg-white rounded-2xl shadow-2xl relative overflow-hidden">
        {/* Close button */}
        <button
          className="absolute top-4 right-4 text-2xl text-gray-600 bg-gray-100 rounded-full p-3 hover:bg-red-500 hover:text-white transition-all duration-300 z-20 shadow-lg"
          onClick={onClose}>
          <GiCancel />
        </button>

        {/* Header */}
        <div className="p-6 border-b border-gray-200">
          <h2 className="text-2xl font-bold text-gray-800">Room Images</h2>
          <p className="text-gray-600 mt-1">{images.length} image(s) available</p>
        </div>

        {/* Images container with natural flex wrap - 3 per row */}
        <div className="p-6 h-[calc(100%-120px)] overflow-y-auto">
          {images.length > 0 ? (
            <div className="flex flex-wrap gap-4 justify-center">
              {images.map((hotelImage, index) => (
                <div
                  key={`${roomId}-${index}`}
                  className="flex-none group relative overflow-hidden rounded-xl shadow-lg hover:shadow-xl transition-all duration-300"
                  style={{
                    flexBasis: "calc(33.333% - 16px)",
                    minWidth: "250px",
                    maxWidth: "350px",
                  }}>
                  <img
                    src={`http://localhost:8080${encodeURI(hotelImage.url)}`}
                    alt={`Room image ${index + 1}`}
                    className="w-full h-auto rounded-xl border-2 border-gray-200 transition-transform duration-300 group-hover:scale-[1.02]"
                    onError={(e) => {
                      console.log("Image failed to load:", hotelImage.url);
                      e.target.style.display = "none";
                    }}
                  />

                  {/* Image number badge */}
                  <div className="absolute top-3 left-3 bg-black bg-opacity-70 text-white text-sm px-2 py-1 rounded-full">{index + 1}</div>
                </div>
              ))}
            </div>
          ) : (
            <div className="flex flex-col items-center justify-center h-full text-gray-500">
              <div className="w-24 h-24 bg-gray-200 rounded-full flex items-center justify-center mb-4">
                <svg className="w-12 h-12 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2-2z"
                  />
                </svg>
              </div>
              <p className="text-xl font-medium">No images available</p>
              <p className="text-sm mt-2">This room doesn't have any images uploaded yet.</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

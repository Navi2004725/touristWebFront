import axios from "axios";
import { useEffect, useMemo, useState } from "react";

export default function useHotelImages() {
  const [hotelImages, setHotelImages] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let isActive = true;

    axios
      .get(import.meta.env.VITE_BACKEND_URL + "/hotels/hotelImages")
      .then((res) => {
        if (!isActive) return;
        setHotelImages(Array.isArray(res.data) ? res.data : []);
      })
      .catch((err) => {
        if (!isActive) return;
        console.error("Failed to load hotel images", err);
        setHotelImages([]);
      })
      .finally(() => {
        if (isActive) {
          setLoading(false);
        }
      });

    return () => {
      isActive = false;
    };
  }, []);

  const imagesByHotelId = useMemo(() => {
    return hotelImages.reduce((acc, image) => {
      if (image?.hotelId === undefined || image?.hotelId === null) return acc;
      const key = String(image.hotelId);
      if (!acc[key]) {
        acc[key] = [];
      }
      acc[key].push(image);
      return acc;
    }, {});
  }, [hotelImages]);

  const getHotelImages = (hotelId) => imagesByHotelId[String(hotelId)] || [];

  const getLatestHotelImage = (hotelId) => {
    const images = getHotelImages(hotelId);
    return images.length > 0 ? images[images.length - 1] : null;
  };

  return {
    hotelImages,
    imagesByHotelId,
    getHotelImages,
    getLatestHotelImage,
    loading,
  };
}

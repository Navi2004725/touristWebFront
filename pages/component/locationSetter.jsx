import React, { useState, useCallback } from "react";
import { GoogleMap, Marker, useJsApiLoader, Autocomplete } from "@react-google-maps/api";

const libraries = ["places"];

export default function DestinationPicker({ onAddressSelect }) {
  const [map, setMap] = useState(null);
  const [marker, setMarker] = useState(null);
  const [address, setAddress] = useState("");
  const [autocomplete, setAutocomplete] = useState(null);

  const { isLoaded } = useJsApiLoader({
    googleMapsApiKey: "AIzaSyDASuTcGTXh-TdMuWI5ZHhVHl5wyJAEVCE", // replace with your key
    libraries,
  });

  const onLoad = useCallback((mapInstance) => {
    setMap(mapInstance);
  }, []);

  const onPlaceChanged = () => {
    if (autocomplete !== null) {
      const place = autocomplete.getPlace();
      if (place.geometry && place.geometry.location) {
        const location = place.geometry.location;
        setMarker({ lat: location.lat(), lng: location.lng() });
        setAddress(place.formatted_address);

        // pass up to parent
        onAddressSelect(place.formatted_address);

        map.panTo(location);
      }
    }
  };

  const handleMapClick = (e) => {
    const geocoder = new window.google.maps.Geocoder();
    const latlng = { lat: e.latLng.lat(), lng: e.latLng.lng() };

    setMarker(latlng);

    geocoder.geocode({ location: latlng }, (results, status) => {
      if (status === "OK" && results[0]) {
        setAddress(results[0].formatted_address);

        // pass up to parent
        onAddressSelect(results[0].formatted_address);
      }
    });
  };

  if (!isLoaded) return <p>Loading map...</p>;

  return (
    <div className="p-4">
      <h2 className="text-lg font-bold mb-2">Select Destination</h2>

      {/* Search box */}
      <Autocomplete onLoad={(ac) => setAutocomplete(ac)} onPlaceChanged={onPlaceChanged}>
        <input type="text" placeholder="Search location..." className="border p-2 w-full mb-2" />
      </Autocomplete>

      {/* Map */}
      <GoogleMap
        center={{ lat: 6.9271, lng: 79.8612 }} // Colombo default
        zoom={12}
        mapContainerStyle={{ height: "300px", width: "100%" }}
        onLoad={onLoad}
        onClick={handleMapClick}>
        {marker && <Marker position={marker} />}
      </GoogleMap>

      {/* Show selected address */}
      <p className="mt-2 text-sm">Selected: {address}</p>
    </div>
  );
}

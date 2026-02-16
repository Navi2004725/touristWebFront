import { Link, Route, Routes } from "react-router-dom";
import { MdLocalHotel } from "react-icons/md";
import { FaTrain } from "react-icons/fa";
import { MdPlace } from "react-icons/md";
import { FaBookmark } from "react-icons/fa";
import HotelsPage from "./admin/hotelsPage";
import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import toast from "react-hot-toast";
import axios from "axios";
import Loader from "./component/loader";
import HotelAdding from "./admin/hotelAdding";
import RoomAddingPage from "./admin/roomAdding";
import UpdataHotel from "./admin/updateHotel";
import RoomsPage from "./admin/roomsPage";
import RoomUpdate from "./admin/roomUpdate";
import ViewBookings from "./admin/viewBooking";
import ViewRoomBookings from "./admin/viewRoomBookings";

export default function AdminPage() {
  const [isAdmin, setIsAdmin] = useState(false);
  const navigate = useNavigate();
  useEffect(() => {
    const token = localStorage.getItem("token");
    if (!token) {
      toast.error("You have to login first");
      navigate("/login");
      return;
    } else {
      axios
        .get("http://localhost:8080/user", {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        })
        .then((res) => {
          if (res.data.role === "admin") {
            setIsAdmin(true);
          } else {
            toast.error("you are not an admin");
            navigate("/login");
          }
        })
        .catch((err) => {
          console.log(err);
          toast.error("You have to login first or something error happened");
          navigate("/login");
        });
    }
  }, []);

  return (
    <>
      {isAdmin ? (
        <div className="w-full h-screen bg-blue-600 flex">
          <div className="w-[350px] h-screen bg-white">
            <div className="flex flex-col gap-5 p-5 text-2xl font-bold absolute mt-5">
              <Link to="/admin/hotels" className="flex items-center gap-2 border-b-3 pb-2">
                <MdLocalHotel /> Hotels
              </Link>
              <Link to="/admin/trains" className="flex items-center gap-2 border-b-3 pb-2">
                <FaTrain /> Trains
              </Link>
              <Link to="/admin/destinations" className="flex items-center gap-2 border-b-3 pb-2">
                <MdPlace />
                Destinations
              </Link>
              <Link to="/admin/bookings" className="flex items-center gap-2 border-b-3 pb-2">
                <FaBookmark />
                Bookings
              </Link>
            </div>
          </div>
          <div className="flex-1 h-screen bg-white">
            <Routes>
              <Route path="hotels" element={<HotelsPage />} />
              <Route path="rooms" element={<RoomsPage />} />
              <Route path="trains" element={<h1>trains</h1>} />
              <Route path="destinations" element={<h1>destinations</h1>} />
              <Route path="bookings/*" element={<ViewBookings />} />
              <Route path="/hotels/addHotels" element={<HotelAdding />} />
              <Route path="/rooms/addRooms" element={<RoomAddingPage />} />
              <Route path="/hotels/updateHotels" element={<UpdataHotel />} />
              <Route path="/rooms/updateRooms" element={<RoomUpdate />} />
              <Route path="/bookings/viewBookings" element={<ViewBookings />} />
              <Route path="/bookings/viewroomBookings" element={<ViewRoomBookings />} />
            </Routes>
          </div>
        </div>
      ) : (
        <Loader></Loader>
      )}
    </>
  );
}

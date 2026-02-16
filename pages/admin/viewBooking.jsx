import { Link, Routes, Route } from "react-router-dom";
import ViewRoomBookings from "./viewRoomBookings";

export default function ViewBookings() {
  return (
    <div className="w-full min-h-screen bg-red-400 flex justify-center items-center gap-5 text-center">
      <Link to="viewroomBookings" className="w-[200px] h-[250px] bg-white rounded-4xl shadow-2xs cursor-pointer overflow-hidden ">
        <img src="/roomBooking.jpg" alt="room" className="w-[200px] h-[150px] m-auto" />
        <span className=" text-xl font-bold italic">Room Bookings</span>
      </Link>
      <Link to="transportBookings" className="w-[200px] h-[250px] bg-white rounded-4xl shadow-2xs cursor-pointer overflow-hidden">
        <img src="/transpotation.jpg" alt="room" className="w-[200px] h-[150px] m-auto" />
        <span className=" text-xl font-bold italic">Transport</span>
      </Link>
      <Link to="destinationBookings" className="w-[200px] h-[250px] bg-white rounded-4xl shadow-2xs cursor-pointer overflow-hidden">
        <img src="/destination.jpg" alt="room" className="w-[200px] h-[150px] m-auto" />
        <span className=" text-xl font-bold italic">Destination</span>
      </Link>
    </div>
  );
}

import axios from "axios";
import { useEffect, useState } from "react";
import toast from "react-hot-toast";
import Loader from "../component/loader";

export default function ViewRoomBookings() {
  const [bookings, setBookings] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    axios
      .get("http://localhost:8080/booking/", {
        headers: {
          Authorization: `Bearer ${localStorage.getItem("token")}`,
        },
      })
      .then((res) => {
        toast.success("Booking data fetched sucessfully");
        setBookings(res.data);
        setLoading(false);
      })
      .catch((err) => {
        console.log(err);
        toast.error("error to fetch booking data");
        setLoading(false);
      });
  }, []);

  async function handleDelete(bookingId) {
    const confirm = window.confirm("Do you want to delete the booking");
    if (confirm) {
      axios
        .delete("http://localhost:8080/booking/delete/" + bookingId)
        .then((res) => {
          toast.success("booking deleted successfully");
          setBookings((prev) => {
            return prev.filter((booking) => booking.bookingId !== bookingId);
          });
          setLoading(false);
        })
        .catch((err) => {
          toast.error("failed to delete booking");
          console.log(err);
          setLoading(false);
        });
    } else {
      return;
    }
  }
  return (
    <div className="bg-red-400 w-full h-screen">
      {loading ? (
        <Loader></Loader>
      ) : (
        <table className="w-[70%] bg-white ml-[5%] absolute top-7 text-2xl border">
          <thead>
            <tr>
              <th>Booking Id</th>
              <th>Name</th>
              <th>Email</th>
              <th>Phone Number</th>
              <th>Booking Date</th>
              <th>Hotel Id</th>
              <th>Room Id</th>
            </tr>
          </thead>
          <tbody>
            {bookings.map((booking) => (
              <tr
                key={booking.bookingId}
                className="border text-black bg-white text-center hover:bg-gray-400 cursor-pointer"
                onClick={() => {
                  handleDelete(booking.bookingId);
                }}>
                <td>{booking.bookingId}</td>
                <td>{booking.name}</td>
                <td>{booking.email}</td>
                <td>{booking.phoneNumber}</td>
                <td>{booking.booked_date}</td>
                <td>{booking.hotelId}</td>
                <td>{booking.roomId}</td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
}

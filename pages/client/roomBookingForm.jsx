import axios from "axios";
import { useState } from "react";
import toast from "react-hot-toast";
import { useLocation, useNavigate } from "react-router-dom";
import { AiFillMinusCircle } from "react-icons/ai";
import { FaCirclePlus } from "react-icons/fa6";
import { GoBookmarkSlashFill } from "react-icons/go";
import { IoMdBookmark } from "react-icons/io";

export default function RoomBookingForm() {
  const location = useLocation();
  const hotelId = location.state?.hotelId;
  const roomData = location.state?.room;
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [date, setDate] = useState(null);
  const [bookingfee, setBookingFee] = useState(roomData.pricePerNight);
  const [days, setDays] = useState(1);
  const [bookingId, setBookingId] = useState("");
  const [userId, setUserId] = useState(0);
  const navigate = useNavigate();

  async function handleBooking() {
    try {
      // 1. Create booking
      const bookingRes = await axios.post("http://localhost:8080/booking/create", {
        name,
        email,
        phoneNumber: phone,
        booked_date: date,
        roomId: roomData.roomId,
        hotelId: hotelId,
      });
      const bookingIdValue = bookingRes.data?.bookingId;
      if (!bookingIdValue) throw new Error("Booking ID not returned");
      setBookingId(bookingIdValue);
      toast.success("Room booked successfully, bookingId retrieved");

      // 2. Update room availability
      await axios.put(
        "http://localhost:8080/rooms/update/" + roomData.roomId,
        {
          roomNumber: roomData.roomNumber,
          roomType: roomData.roomType,
          capacity: roomData.capacity,
          pricePerNight: roomData.pricePerNight,
          available: false,
          description: roomData.description,
          hotel: { hotelId },
        },
        {
          headers: {
            Authorization: `Bearer ${localStorage.getItem("token")}`,
          },
        }
      );
      toast.success("Room data updated successfully");

      // 3. Get userId
      const userRes = await axios.get("http://localhost:8080/user", {
        headers: {
          Authorization: `Bearer ${localStorage.getItem("token")}`,
        },
      });
      const userIdValue = userRes.data?.id;
      if (!userIdValue) throw new Error("User ID not returned");
      setUserId(userIdValue);
      toast.success("User ID retrieved successfully");

      // 4. Make payment
      await axios.post(
        "http://localhost:8080/payment/rooms/create",
        {
          userId: userIdValue, // use local variable (not state, which updates async)
          amount: bookingfee,
          paymentPurpose: "room booking",
          bookingId: bookingIdValue,
        },
        {
          headers: {
            Authorization: `Bearer ${localStorage.getItem("token")}`,
          },
        }
      );
      toast.success("Payment accepted successfully");

      // 5. Navigate
      navigate("/accomodations");
    } catch (err) {
      console.error(err);
      toast.error(`Something went wrong: ${err.message}`);
    }
  }

  const pricePerNight = roomData.pricePerNight;

  function handleminusButton() {
    let current_price = bookingfee;
    if (days > 1) {
      setDays(days - 1);
      setBookingFee((current_price -= pricePerNight));
    } else {
      setDays(1);
      toast(
        <span className="flex items-center gap-2">
          <IoMdBookmark className="text-2xl" />
          Book more than 0 nights
        </span>,
        {
          style: {
            background: "red",
            color: "white",
            textAlign: "center",
          },
        }
      );
    }
  }

  function handlePlusButton() {
    let current_price = bookingfee;
    if (days < 10) {
      setDays(days + 1);
      setBookingFee((current_price += pricePerNight));
    } else {
      toast(
        <span className="flex items-center gap-2">
          <GoBookmarkSlashFill className="text-2xl" />
          You cannot book a room for more than 10 days
        </span>,
        {
          style: {
            background: "red",
            color: "white",
            textAlign: "center",
          },
        }
      );
    }
  }

  return (
    <div className="w-full min-h-screen bg-gray-900">
      <div className="w-[50%] h-[420px] ml-[25%] bg-white flex flex-col gap-8 items-center text-2xl  text-black absolute mt-10 rounded-2xl shadow-2xl">
        <h1 className="font-bold underline italic text-3xl">Room Booking Form</h1>
        <div className="flex ml-[2%] gap-1.5">
          <label>Name : </label>
          <input className="border bg-gray-300 text-black rounded-3xl" type="text" placeholder="Enter your name here" value={name} onChange={(e) => setName(e.target.value)} />
        </div>
        <div className="flex ml-[2%] gap-1.5">
          <label>Email : </label>
          <input className="border bg-gray-300 text-black rounded-3xl" type="text" placeholder="Enter your email here" value={email} onChange={(e) => setEmail(e.target.value)} />
        </div>
        <div className="flex ml-[15%] gap-1.5">
          <label>Phone Number : </label>
          <input className="border bg-gray-300 text-black rounded-3xl" type="text" placeholder="071****" value={phone} onChange={(e) => setPhone(e.target.value)} />
        </div>
        <div className="flex ml-[2%] gap-1.5">
          <label>Booking date : </label>
          <input className="border bg-gray-300 text-black rounded-3xl" type="date" value={date} onChange={(e) => setDate(e.target.value)} />
        </div>
        <div className="flex w-full h-[100px] justify-center gap-1.5 bg-blue-500 text-white">
          <p>How many nights you are suppose to book</p>
          <div className="flex flex-row gap-1.5 absolute ml-[76%]">
            <button>
              <AiFillMinusCircle
                onClick={() => {
                  handleminusButton();
                }}
              />
            </button>
            <span>{days}</span>
            <button>
              <FaCirclePlus
                onClick={() => {
                  handlePlusButton();
                }}
              />
            </button>
          </div>
          <div className="flex text-3xl ml-[60%] absolute mt-10">
            <p>Total cost : </p>
            <span>{bookingfee.toLocaleString("en-US", { minimumFractionDigits: 2 })}</span>
          </div>
        </div>
        <button
          className="w-[200px] h-[50px]  flex-row absolute mt-[60%] text-white bg-blue-500 shadow-2xs rounded-3xl border-white hover:bg-white hover:text-blue-500 hover:border-blue-500 cursor-pointer"
          onClick={handleBooking}>
          Confirm Booking
        </button>
      </div>
    </div>
  );
}

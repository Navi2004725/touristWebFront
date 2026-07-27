import axios from "axios";
import { useState } from "react";
import toast from "react-hot-toast";
import { useLocation, useNavigate } from "react-router-dom";
import { AiFillMinusCircle } from "react-icons/ai";
import { FaCirclePlus } from "react-icons/fa6";
import PageHeader from "../component/ui/PageHeader";
import Input from "../component/ui/Input";
import Button from "../component/ui/Button";
import Badge from "../component/ui/Badge";

export default function RoomBookingForm() {
  const location = useLocation();
  const hotelId = location.state?.hotelId;
  const roomData = location.state?.room;
  const navigate = useNavigate();

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [date, setDate] = useState("");
  const [days, setDays] = useState(1);
  const [submitting, setSubmitting] = useState(false);

  if (!roomData) {
    return (
      <div className="text-center py-20">
        <p className="text-slate-500">No room selected.</p>
        <Button variant="primary" className="mt-4" onClick={() => navigate("/accomodations")}>
          Back to Hotels
        </Button>
      </div>
    );
  }

  const pricePerNight = roomData.pricePerNight;
  const bookingfee = pricePerNight * days;

  async function handleBooking() {
    if (!name || !email || !phone || !date) {
      toast.error("Please fill in all fields");
      return;
    }
    setSubmitting(true);
    try {
      const bookingRes = await axios.post(import.meta.env.VITE_BACKEND_URL + "/booking/create", {
        name,
        email,
        phoneNumber: phone,
        booked_date: date,
        roomId: roomData.roomId,
        hotelId,
      });
      const bookingIdValue = bookingRes.data?.bookingId;
      if (!bookingIdValue) throw new Error("Booking ID not returned");

      await axios.put(
        import.meta.env.VITE_BACKEND_URL + `/rooms/update/${roomData.roomId}`,
        {
          roomNumber: roomData.roomNumber,
          roomType: roomData.roomType,
          capacity: roomData.capacity,
          pricePerNight: roomData.pricePerNight,
          available: false,
          description: roomData.description,
          hotel: { hotelId },
        },
        { headers: { Authorization: `Bearer ${localStorage.getItem("token")}` } },
      );

      const userRes = await axios.get(import.meta.env.VITE_BACKEND_URL + "/user", {
        headers: { Authorization: `Bearer ${localStorage.getItem("token")}` },
      });
      const userIdValue = userRes.data?.id;
      if (!userIdValue) throw new Error("User ID not returned");

      await axios.post(
        import.meta.env.VITE_BACKEND_URL + "/payment/rooms/create",
        {
          userId: userIdValue,
          amount: bookingfee,
          paymentPurpose: "room booking",
          bookingId: bookingIdValue,
        },
        { headers: { Authorization: `Bearer ${localStorage.getItem("token")}` } },
      );

      toast.success("Booking confirmed! Enjoy your stay.");
      navigate("/accomodations");
    } catch (err) {
      toast.error(`Booking failed: ${err.message}`);
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <div>
      <PageHeader title="Complete Your Booking" subtitle={`Room ${roomData.roomNumber} — ${roomData.roomType}`} />

      <section className="max-w-2xl mx-auto px-4 sm:px-6 py-10">
        <div className="bg-white rounded-2xl shadow-lg border border-slate-100 overflow-hidden">
          <div className="bg-brand-50 px-6 py-4 border-b border-brand-100 flex flex-wrap items-center justify-between gap-3">
            <div>
              <p className="text-sm text-brand-600 font-medium">Price per night</p>
              <p className="text-xl font-bold text-brand-800">LKR {pricePerNight.toLocaleString()}</p>
            </div>
            <Badge variant="info">
              {days} night{days > 1 ? "s" : ""}
            </Badge>
          </div>

          <div className="p-6 md:p-8 space-y-5">
            <Input label="Full Name" id="name" placeholder="Enter your full name" value={name} onChange={(e) => setName(e.target.value)} />
            <Input label="Email" id="email" type="email" placeholder="your@email.com" value={email} onChange={(e) => setEmail(e.target.value)} />
            <Input label="Phone Number" id="phone" type="tel" placeholder="+94 7X XXX XXXX" value={phone} onChange={(e) => setPhone(e.target.value)} />
            <Input label="Check-in Date" id="date" type="date" value={date} onChange={(e) => setDate(e.target.value)} />

            <div className="rounded-xl bg-slate-50 border border-slate-100 p-5">
              <p className="text-sm font-medium text-slate-700 mb-3">Number of nights</p>
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-4">
                  <button
                    type="button"
                    onClick={() => (days > 1 ? setDays(days - 1) : toast.error("Minimum 1 night"))}
                    className="text-brand-600 hover:text-brand-800 cursor-pointer">
                    <AiFillMinusCircle size={28} />
                  </button>
                  <span className="text-2xl font-bold text-slate-900 w-8 text-center">{days}</span>
                  <button
                    type="button"
                    onClick={() => (days < 10 ? setDays(days + 1) : toast.error("Maximum 10 nights"))}
                    className="text-brand-600 hover:text-brand-800 cursor-pointer">
                    <FaCirclePlus size={26} />
                  </button>
                </div>
                <div className="text-right">
                  <p className="text-sm text-slate-500">Total</p>
                  <p className="text-2xl font-bold text-brand-700">LKR {bookingfee.toLocaleString("en-US", { minimumFractionDigits: 2 })}</p>
                </div>
              </div>
            </div>

            <Button variant="primary" size="lg" className="w-full" onClick={handleBooking} disabled={submitting}>
              {submitting ? "Processing..." : "Confirm Booking"}
            </Button>
          </div>
        </div>
      </section>
    </div>
  );
}

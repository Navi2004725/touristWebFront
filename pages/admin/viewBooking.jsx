import { Link } from "react-router-dom";
import { MdHotel } from "react-icons/md";
import { FaTrain } from "react-icons/fa";
import { MdPlace } from "react-icons/md";

const bookingTypes = [
  { to: "viewroomBookings", label: "Room Bookings", description: "View and manage hotel room reservations", icon: MdHotel, color: "bg-brand-50 text-brand-600" },
  { to: "transportBookings", label: "Transport", description: "Train and vehicle bookings", icon: FaTrain, color: "bg-amber-50 text-amber-600", disabled: true },
  { to: "destinationBookings", label: "Destinations", description: "Tour and destination bookings", icon: MdPlace, color: "bg-purple-50 text-purple-600", disabled: true },
];

export default function ViewBookings() {
  return (
    <div>
      <div className="mb-8">
        <h1 className="font-display text-2xl md:text-3xl font-bold text-slate-900">Bookings</h1>
        <p className="text-slate-500 mt-1">Manage all reservation types</p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {bookingTypes.map(({ to, label, description, icon: Icon, color, disabled }) => (
          disabled ? (
            <div key={to} className="bg-white rounded-2xl border border-slate-100 p-6 opacity-60">
              <div className={`w-12 h-12 rounded-xl ${color} flex items-center justify-center mb-4`}><Icon size={24} /></div>
              <h3 className="font-semibold text-slate-900">{label}</h3>
              <p className="text-sm text-slate-500 mt-1">{description}</p>
              <span className="inline-block mt-3 text-xs font-medium text-slate-400 bg-slate-100 px-2 py-1 rounded-full">Coming Soon</span>
            </div>
          ) : (
            <Link key={to} to={to} className="bg-white rounded-2xl border border-slate-100 p-6 card-hover group">
              <div className={`w-12 h-12 rounded-xl ${color} flex items-center justify-center mb-4 group-hover:scale-110 transition-transform`}><Icon size={24} /></div>
              <h3 className="font-semibold text-slate-900 group-hover:text-brand-700 transition-colors">{label}</h3>
              <p className="text-sm text-slate-500 mt-1">{description}</p>
            </Link>
          )
        ))}
      </div>
    </div>
  );
}

import HeadersPage from "../component/headers";
import { Link } from "react-router-dom";

export default function ServicePage() {
  return (
    <div className="w-full min-h-screen bg-gray-900">
      <div className="flex flex-col w-[70%] m-auto gap-[30px] border-transparent  items-center">
        <h1 className="text-5xl text-white font-extrabold">Welcome to ceylon Sudda</h1>
        <h2 className="mr-[80%] text-white font-bold text-4xl">Our Services</h2>

        <div className="w-full h-[300px] mt-[40px]  border-transparent">
          <h1 className="mr-[70%] text-white text-2xl font-bold mt-2">Accommodation</h1>
          <img src="accomodation.jpg" alt="accomodation" className="w-[230px] h-[150px] absolute ml-[50%]" />
          <p className="text-white text-xl italic mt-3">
            Comfortable hotels, guesthouses, and homestays to ensure a relaxing stay <br /> throughout your journey.
          </p>
          <Link to="/accomodations" className="text-white bg-gray-400 w-[200px] rounded-2xl text-1xl p-[10px] text-center font-bold hover:bg-gray-600 mt-15 ml-[30%] absolute">
            Book Hotels
          </Link>
        </div>
        <div className="w-full h-[300px] border-transparent">
          <h1 className="mr-[70%] text-white text-2xl font-bold mt-2">Transpotation</h1>
          <img src="transpotation.jpg" alt="transpotation" className="w-[230px] h-[150px] absolute ml-[50%]" />
          <p className="text-white text-xl italic mt-3">
            Safe and convenient vehicles for city tours, airport transfers, and <br />
            long-distance travel across Sri Lanka.
          </p>
          <button className="text-white bg-gray-400 w-[200px] rounded-2xl text-1xl p-[10px] font-bold hover:bg-gray-600 mt-15 ml-[30%] absolute">Book Trains</button>
        </div>
        <div className="w-full h-[300px]  border-transparent">
          <h1 className="mr-[70%] text-white text-2xl font-bold mt-2">Tourist Destination</h1>
          <img src="destination.jpg" alt="destination" className="w-[230px] h-[150px] absolute ml-[50%]" />
          <p className="text-white text-xl italic mt-3">
            Discover breathtaking beaches, cultural landmarks, and scenic <br />
            mountains with guided recommendations.
          </p>
          <button className="text-white bg-gray-400 w-[200px] rounded-2xl text-1xl p-[10px] font-bold hover:bg-gray-600 mt-15 ml-[30%] absolute">Book Destinations</button>
        </div>
      </div>
    </div>
  );
}

import { FaLocationDot } from "react-icons/fa6";
import { MdLocalPostOffice } from "react-icons/md";
import { FaPhoneAlt } from "react-icons/fa";
import { IoLogoWhatsapp } from "react-icons/io";
export default function ContactUsPage() {
  return (
    <div className="w-full h-full bg-gray-900">
      {/**Our contact numbers locations etc */}
      <div className="w-[70%] h-[50%] border-b-2 border-gray-500 shadow-2xs m-auto text-white text-shadow-2xs mt-3">
        <div className="absolute ml-[50%] mt-[10%]">
          <iframe
            src="https://www.google.com/maps?q=6.7597755713636465,79.90121462272857&hl=en&z=18&output=embed"
            width="300px"
            height="200px"
            style={{ border: 0 }}
            allowfullscreen
            loading="lazy"
            referrerpolicy="no-referrer-when-downgrade"></iframe>
        </div>
        <h1 className="text-2xl mt-[10%] absolute">
          Ceylonese{"("}pvt{") "} Ltd
        </h1>
        <p className="text-1xl flex absolute mt-[13%] gap-0.5">
          <FaLocationDot />
          57/13, Galkanuwa Road, Gorakana, Moratuwa, SriLanka
        </p>
        <p className="text-1xl flex absolute mt-[16%] font-bold gap-0.5">
          <MdLocalPostOffice />
          10400
        </p>
        <p className="text-1xl flex absolute mt-[19%] font-bold gap-2">
          <FaPhoneAlt />
          <a href="tel:+94765601923" className="hover:underline">
            +94 76 560 1923
          </a>
          {" / "} <FaPhoneAlt />
          <a href="tel:+94769653219" className="hover:underline">
            +94 76 965 3219
          </a>
        </p>
        <p className="text-1xl flex absolute mt-[22%] font-bold gap-1">
          <IoLogoWhatsapp />
          <a href="https://wa.me/94769653219" target="_blank" rel="noopener noreferrer" className="hover:underline">
            +94 76 965 3219
          </a>
        </p>
      </div>
      {/**people feedback and ratings etc */}
      <div></div>
    </div>
  );
}

import toast from "react-hot-toast";
import { Link, useNavigate } from "react-router-dom";
import { useEffect } from "react";
import { useState } from "react";

export default function HeadersPage() {
  const navigate = useNavigate();
  const [avatarUrl, setAvatarUrl] = useState("");

  useEffect(() => {
    // Generate a random avatar for each user session
    const randomSeed = Math.floor(Math.random() * 1000); // random number
    const url = `https://avatars.dicebear.com/api/avataaars/${randomSeed}.svg`;
    setAvatarUrl(url);
  }, []);

  function handleLogout() {
    const confirm = window.confirm("Do you want to logout");
    if (confirm) {
      const token = localStorage.getItem("token");
      if (!token) {
        toast("You need to login first", {
          style: {
            background: "red",
            color: "white",
          },
        });
      } else {
        localStorage.removeItem("token");
        console.log("sucessfully deleted token");
        navigate("/login");
        return;
      }
    } else {
      return;
    }
  }

  return (
    <div className="flex flex-row w-full h-[50px] p-[10px] bg-white">
      <div className="text-xl flex gap-10 ml-[45%] absolute">
        <Link to="/">Services</Link>
        <Link to="/aboutUs">About Us</Link>
        <Link to="/contactUs">Contact Us</Link>
      </div>
      <Link to="/login" className="text-xl flex ml-[80%] absolute gap-10 top-2 bg-green-800 p-[5px] text-white shadow-2xl hover:bg-green-950 cursor-pointer rounded-2xl px-5">
        Signup
      </Link>

      {/* Orange Circle with avatar */}
      <div className="rounded-full w-[40px] h-[40px] ml-[89%] top-1 absolute overflow-hidden border-2 border-white">
        {avatarUrl && <img src={avatarUrl} alt="avatar" className="w-full h-full object-cover" />}
      </div>
      <button
        className="text-xl flex flex-row ml-[93%] absolute  top-2 bg-red-600 p-[5px] text-white shadow-2xl hover:bg-red-700 cursor-pointer rounded-2xl px-3"
        onClick={handleLogout}>
        Log Out
      </button>
    </div>
  );
}

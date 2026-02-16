import { useState } from "react";
import axios from "axios";
import { toast } from "react-hot-toast";
import { useNavigate } from "react-router-dom";
import { Link } from "react-router-dom";
import { useGoogleLogin } from "@react-oauth/google";

export default function LoginPage() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const navigate = useNavigate();

  async function handleLogin() {
    try {
      const res = await axios.post("http://localhost:8080/auth/login", {
        email: email,
        password: password,
      });

      if (res.status === 200) {
        toast.success("Login successful");
        localStorage.setItem("token", res.data.token);
        console.log(res.data.token);
        if (res.data.role === "admin") {
          navigate("/admin");
        } else {
          navigate("/");
        }
      } else {
        toast.error("Login Failed");
        localStorage.removeItem("token");
      }
    } catch (err) {
      console.log(err);
      toast.error("Login Failed");
      localStorage.removeItem("token");
    }
  }

  const googleLogin = useGoogleLogin({
    onSuccess: async (res) => {
      try {
        // res contains access_token
        console.log("Google login success:", res);

        // Send token to backend
        const response = await axios.post("http://localhost:8080/auth/signUp", {
          token: res.access_token,
        });

        toast.success("Google login successful");
        localStorage.setItem("token", response.data.token);

        if (response.data.role === "admin") {
          navigate("/admin");
        } else {
          navigate("/");
        }
      } catch (err) {
        console.error(err);
        toast.error("Google Login Failed");
      }
    },
    onError: () => {
      toast.error("Google login error");
    },
  });

  return (
    <div className="w-screen h-screen flex flex-col bg-red-400">
      <div className="w-[500px] h-[500px] bg-white m-auto justify-center items-center flex flex-col gap-5 rounded-lg shadow-2xl text-2xl">
        <h2 className="mb-8 text-3xl font-bold">Login Page</h2>
        <label>Username</label>
        <input className="p-[5px] text-center text-xl" type="email" placeholder="Enter your email in here" onChange={(e) => setEmail(e.target.value)} />
        <label>Password</label>
        <input className="p-[5px] text-center text-xl" type="password" placeholder="Enter your password in here" onChange={(e) => setPassword(e.target.value)} />
        <button
          className="bg-green-600 shadow-2xl text-white border border-green-900 mt-8 p-[5px] rounded-xl font-bold cursor-pointer hover:bg-white hover:text-green-600 hover:border-green-600"
          onClick={handleLogin}>
          Login
        </button>
        <span>
          <Link onClick={() => googleLogin()} className="text-blue-800 font-bold">
            Sign up
          </Link>
        </span>
        <span>
          or don't have an account?{" "}
          <Link className="text-blue-800 font-bold" to="/register">
            Register{" "}
          </Link>
          in here
        </span>
      </div>
    </div>
  );
}

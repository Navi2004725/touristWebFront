import axios from "axios";
import { useState } from "react";
import toast from "react-hot-toast";
import { useNavigate } from "react-router-dom";

export default function RegisterPage() {
  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const navigate = useNavigate();

  async function handleRegister() {
    try {
      if (password === confirmPassword) {
        const res = await axios.post("http://localhost:8080/", {
          firstName: firstName,
          lastName: lastName,
          email: email,
          password: password,
        });
        if (res.status === 201) {
          console.log(res);
          toast.success("Register successful");
          navigate("/login");
        } else {
          toast.error("Register Failed");
          return;
        }
      } else {
        // handle password mismatch here
        toast.error("Password and Confirm Password do not match");
        return;
      }
    } catch (err) {
      console.log(err);
      toast.error("something error happened");
      return;
    }
  }

  return (
    <div className="w-screen h-screen flex flex-col bg-red-400">
      <div className="w-[600px] h-[600px] m-auto bg-white justify-center items-center flex flex-col gap-3 rounded-lg shadow-2xl text-xl">
        <h2 className="text-3xl font-bold">Register Page</h2>
        <label>First name</label>
        <input
          className="border border-black p-[3px] text-center"
          type="text"
          onChange={(e) => {
            setFirstName(e.target.value);
          }}
        />
        <label>Last name</label>
        <input
          className="border border-black p-[3px] text-center"
          type="text"
          onChange={(e) => {
            setLastName(e.target.value);
          }}
        />
        <label>email</label>
        <input
          className="border border-black p-[3px] text-center"
          type="email"
          onChange={(e) => {
            setEmail(e.target.value);
          }}
        />
        <label>Password</label>
        <input
          className="border border-black text-center p-[3px]"
          type="password"
          onChange={(e) => {
            setPassword(e.target.value);
          }}
        />
        <label>Confirm password</label>
        <input
          className="border border-black p-[3px] text-center"
          type="password"
          onChange={(e) => {
            setConfirmPassword(e.target.value);
          }}
        />
        <button className="bg-green-600 shadow-2xl text-white border border-green-900" onClick={handleRegister}>
          Register
        </button>
      </div>
    </div>
  );
}

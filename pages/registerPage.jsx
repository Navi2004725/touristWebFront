import axios from "axios";
import { useState } from "react";
import toast from "react-hot-toast";
import { useNavigate, Link } from "react-router-dom";
import Input from "./component/ui/Input";
import Button from "./component/ui/Button";

export default function RegisterPage() {
  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  async function handleRegister() {
    if (password !== confirmPassword) {
      toast.error("Passwords do not match");
      return;
    }
    setLoading(true);
    try {
      const res = await axios.post(import.meta.env.VITE_BACKEND_URL + "/", { firstName, lastName, email, password });
      if (res.status >= 200 && res.status < 300) {
        toast.success("Account created!");
        navigate("/login", { replace: true });
      }
    } catch {
      toast.error("Registration failed. Please try again.");
      console.log(import.meta.env.VITE_BACKEND_URL);
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="min-h-screen flex">
      <div className="hidden lg:flex lg:w-1/2 relative bg-gradient-to-br from-brand-700 to-brand-900 items-center justify-center p-12">
        <div
          className="absolute inset-0 opacity-30 bg-cover bg-center"
          style={{ backgroundImage: "url('https://images.unsplash.com/photo-1596422846543-75c6fc197f07?w=1200&q=80')" }}
        />
        <div className="relative text-white text-center max-w-md">
          <h1 className="font-display text-4xl font-bold">Join Ceylon Sudda</h1>
          <p className="mt-4 text-brand-100 text-lg">Create an account and start exploring Sri Lanka today.</p>
        </div>
      </div>

      <div className="flex-1 flex items-center justify-center p-6 sm:p-12 bg-sand-50">
        <div className="w-full max-w-md">
          <div className="lg:hidden mb-8 text-center">
            <Link to="/" className="font-display text-2xl font-bold text-brand-800">
              Ceylon <span className="text-brand-500">Sudda</span>
            </Link>
          </div>

          <div className="bg-white rounded-2xl shadow-xl border border-slate-100 p-8">
            <h2 className="font-display text-2xl font-bold text-slate-900">Create account</h2>
            <p className="text-slate-500 mt-1 text-sm">Join thousands of travelers</p>

            <div className="mt-6 space-y-4">
              <div className="grid grid-cols-2 gap-3">
                <Input label="First Name" id="firstName" placeholder="First" value={firstName} onChange={(e) => setFirstName(e.target.value)} />
                <Input label="Last Name" id="lastName" placeholder="Last" value={lastName} onChange={(e) => setLastName(e.target.value)} />
              </div>
              <Input label="Email" id="email" type="email" placeholder="you@example.com" value={email} onChange={(e) => setEmail(e.target.value)} />
              <Input label="Password" id="password" type="password" placeholder="Create a password" value={password} onChange={(e) => setPassword(e.target.value)} />
              <Input
                label="Confirm Password"
                id="confirmPassword"
                type="password"
                placeholder="Confirm password"
                value={confirmPassword}
                onChange={(e) => setConfirmPassword(e.target.value)}
              />
            </div>

            <Button type="button" variant="primary" size="lg" className="w-full mt-6" onClick={handleRegister} disabled={loading}>
              {loading ? "Creating account..." : "Create Account"}
            </Button>

            <p className="mt-6 text-center text-sm text-slate-500">
              Already have an account?{" "}
              <Link to="/login" className="text-brand-600 font-semibold hover:text-brand-700">
                Sign in
              </Link>
            </p>
          </div>

          <p className="text-center mt-4">
            <Link to="/" className="text-sm text-slate-500 hover:text-brand-600">
              Back to home
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
}

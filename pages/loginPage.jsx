import { useState } from "react";
import axios from "axios";
import { toast } from "react-hot-toast";
import { useNavigate, Link } from "react-router-dom";
import { useGoogleLogin } from "@react-oauth/google";
import { FaGoogle } from "react-icons/fa";
import Input from "./component/ui/Input";
import Button from "./component/ui/Button";

export default function LoginPage() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  async function handleLogin() {
    setLoading(true);
    try {
      const res = await axios.post(import.meta.env.VITE_BACKEND_URL + "/auth/login", { email, password });
      if (res.status === 200) {
        toast.success("Welcome back!");
        localStorage.setItem("token", res.data.token);
        navigate(res.data.role === "admin" ? "/admin" : "/");
      }
    } catch {
      toast.error("Invalid email or password");
      localStorage.removeItem("token");
    } finally {
      setLoading(false);
    }
  }

  const googleLogin = useGoogleLogin({
    onSuccess: async (res) => {
      try {
        const response = await axios.post(import.meta.env.VITE_BACKEND_URL + "/auth/signUp", { token: res.access_token });
        toast.success("Signed in with Google");
        localStorage.setItem("token", response.data.token);
        navigate(response.data.role === "admin" ? "/admin" : "/");
      } catch {
        toast.error("Google sign-in failed");
      }
    },
    onError: () => toast.error("Google login error"),
  });

  return (
    <div className="min-h-screen flex">
      <div className="hidden lg:flex lg:w-1/2 relative bg-gradient-to-br from-brand-800 to-brand-900 items-center justify-center p-12">
        <div
          className="absolute inset-0 opacity-30 bg-cover bg-center"
          style={{ backgroundImage: "url('https://images.unsplash.com/photo-1588258344083-25748bb852a0?w=1200&q=80')" }}
        />
        <div className="relative text-white text-center max-w-md">
          <h1 className="font-display text-4xl font-bold">Ceylon Sudda</h1>
          <p className="mt-4 text-brand-100 text-lg">Sign in to book hotels and manage your Sri Lankan adventures.</p>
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
            <h2 className="font-display text-2xl font-bold text-slate-900">Welcome back</h2>
            <p className="text-slate-500 mt-1 text-sm">Sign in to your account</p>

            <div className="mt-6 space-y-4">
              <Input label="Email" id="email" type="email" placeholder="you@example.com" value={email} onChange={(e) => setEmail(e.target.value)} />
              <Input label="Password" id="password" type="password" placeholder="Enter your password" value={password} onChange={(e) => setPassword(e.target.value)} />
            </div>

            <Button variant="primary" size="lg" className="w-full mt-6" onClick={handleLogin} disabled={loading}>
              {loading ? "Signing in..." : "Sign In"}
            </Button>

            <div className="relative my-6">
              <div className="absolute inset-0 flex items-center">
                <div className="w-full border-t border-slate-200" />
              </div>
              <div className="relative flex justify-center text-sm">
                <span className="px-3 bg-white text-slate-500">or continue with</span>
              </div>
            </div>

            <Button variant="secondary" size="lg" className="w-full" onClick={() => googleLogin()}>
              <FaGoogle className="text-red-500" /> Google
            </Button>

            <p className="mt-6 text-center text-sm text-slate-500">
              Don't have an account?{" "}
              <Link to="/register" className="text-brand-600 font-semibold hover:text-brand-700">
                Register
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

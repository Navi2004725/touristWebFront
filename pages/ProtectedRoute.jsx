import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import Loader from "./component/loader"; // optional, for loading UI
import toast from "react-hot-toast";

const ProtectedRoute = ({ children }) => {
  const navigate = useNavigate();
  const [isLoading, setIsLoading] = useState(true); // to show loader while checking token
  const [isAuthenticated, setIsAuthenticated] = useState(false);

  useEffect(() => {
    const token = localStorage.getItem("token");

    if (!token) {
      // No token → redirect to login
      toast("You need to log in to access this page", {
        style: {
          background: "#0ea5e9", // blue-ish
          color: "#fff",
        },
      });
      navigate("/login");
      return;
    }

    // Optional: If you want, you can verify token with backend
    // For now, just check if it exists
    setIsAuthenticated(true);
    setIsLoading(false);
  }, [navigate]);

  if (isLoading) {
    // Show a loader while checking token
    return <Loader />;
  }

  if (!isAuthenticated) {
    // This is just a safeguard, usually navigate() will already redirect
    return null;
  }

  // Render the protected component
  return children;
};

export default ProtectedRoute;

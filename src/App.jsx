import "./App.css";
import { BrowserRouter } from "react-router-dom";
import { Routes, Route } from "react-router-dom";
import LoginPage from "../pages/loginPage";
import { Toaster } from "react-hot-toast";
import UserPage from "../pages/userPage";
import RegisterPage from "../pages/registerPage";
import AdminPage from "../pages/adminPage";
import { GoogleOAuthProvider } from "@react-oauth/google";
const clientId = "377373171669-rl4l17mpumagb64q6lvvsjavik83nftp.apps.googleusercontent.com";
function App() {
  return (
    <BrowserRouter>
      <GoogleOAuthProvider clientId={clientId}>
        <div className="w-full h-screen">
          <div className="w-full h-screen bg-yellow-200">
            <Toaster position="top-center" />
            <Routes>
              {/* Redirect root (/) to /user */}
              {/* <Route path="/" element={<Navigate to="/user" replace />} /> */}
              <Route path="/login" element={<LoginPage />} />
              <Route path="/register" element={<RegisterPage />} />
              <Route path="/admin/*" element={<AdminPage />} />
              <Route path="/*" element={<UserPage />} />
            </Routes>
          </div>
        </div>
      </GoogleOAuthProvider>
    </BrowserRouter>
  );
}

export default App;

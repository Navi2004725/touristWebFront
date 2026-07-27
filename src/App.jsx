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
        <div className="min-h-screen bg-sand-50">
          <Toaster
            position="top-center"
            toastOptions={{
              duration: 3500,
              style: {
                background: "#134e4a",
                color: "#fff",
                borderRadius: "12px",
                padding: "12px 20px",
                fontSize: "14px",
              },
              success: { iconTheme: { primary: "#2dd4bf", secondary: "#fff" } },
              error: { style: { background: "#dc2626" } },
            }}
          />
          <Routes>
            <Route path="/login" element={<LoginPage />} />
            <Route path="/register" element={<RegisterPage />} />
            <Route path="/admin/*" element={<AdminPage />} />
            <Route path="/*" element={<UserPage />} />
          </Routes>
        </div>
      </GoogleOAuthProvider>
    </BrowserRouter>
  );
}

export default App;

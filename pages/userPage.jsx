import { Route, Routes } from "react-router-dom";
import HeadersPage from "./component/headers";
import Footer from "./component/footer";
import RoomBookingPage from "./client/roomBooking";
import ServicePage from "./client/servicePage";
import RoomBookingConfirmPage from "./client/roomBookingConfirm";
import ProtectedRoute from "./ProtectedRoute";
import RoomBookingForm from "./client/roomBookingForm";
import ContactUsPage from "./client/contactUsPage";
import AboutUsPage from "./client/aboutUsPage";

export default function UserPage() {
  return (
    <div className="min-h-screen flex flex-col bg-sand-50">
      <HeadersPage />
      <main className="flex-1">
        <Routes>
          <Route path="/" element={<ServicePage />} />
          <Route path="/accomodations" element={<RoomBookingPage />} />
          <Route
            path="/accomodations/confirm"
            element={
              <ProtectedRoute>
                <RoomBookingConfirmPage />
              </ProtectedRoute>
            }
          />
          <Route path="/accomodations/form" element={<RoomBookingForm />} />
          <Route path="/contactUs" element={<ContactUsPage />} />
          <Route path="/aboutUs" element={<AboutUsPage />} />
        </Routes>
      </main>
      <Footer />
    </div>
  );
}

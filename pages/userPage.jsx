import { Link, Route, Routes } from "react-router-dom";
import HeadersPage from "./component/headers";
import RoomBookingPage from "./client/roomBooking";
import ServicePage from "./client/servicePage";
import RoomBookingConfirmPage from "./client/roomBookingConfirm";
import ProtectedRoute from "./ProtectedRoute";
import RoomBookingForm from "./client/roomBookingForm";
import ContactUsPage from "./client/contactUsPage";

export default function UserPage() {
  return (
    <div className="w-full h-screen bg-gray-900">
      <HeadersPage></HeadersPage>
      <div className="w-full h-screen">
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
        </Routes>
      </div>
    </div>
  );
}

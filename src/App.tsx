import { BrowserRouter, Routes, Route } from "react-router-dom";

import Home from "./pages/Home";
import Login from "./pages/Login";
import Orders from "./pages/Orders";
import Payment from "./pages/Payment";
import Profile from "./pages/Profile";
import Admin from "./pages/Admin";
import FarmerID from "./pages/FarmerID";
import BannerDetails from "./components/BannerDetails/BannerDetails";

export default function App() {
  return (
    <BrowserRouter>
      <Routes>

        {/* Home */}
        <Route path="/" element={<Home />} />

        {/* Banner Details */}
        <Route path="/banner/:id" element={<BannerDetails />} />

        {/* Farmer ID */}
        <Route path="/farmer-id" element={<FarmerID />} />

        {/* Login */}
        <Route path="/login" element={<Login />} />

        {/* Orders */}
        <Route path="/orders" element={<Orders />} />

        {/* Payment */}
        <Route path="/payment" element={<Payment />} />

        {/* Profile */}
        <Route path="/profile" element={<Profile />} />

        {/* Admin */}
        <Route path="/admin" element={<Admin />} />

      </Routes>
    </BrowserRouter>
  );
}
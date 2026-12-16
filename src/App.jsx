import { useState } from "react";
import { Routes, Route, useLocation } from "react-router-dom";


import Home from "./pages/Home.jsx";
import WorkshopNavigation from "./components/WorkshopNavigation.jsx";
import AllWorkshops from "./pages/AllWorkshops.jsx";
import WorkshopsByCity from "./pages/WorkshopsByCity.jsx";
import WorkshopsByType from "./pages/WorkshopsByType.jsx";

import Login from "./pages/Login";
import Signup from "./pages/Signup";
import ForgotPassword from "./pages/ForgotPassword";
import Profile from "./pages/Profile";

import Header from "./components/Header";
import NavBar from "./components/NavBar.jsx";
import Footer from "./components/Footer.jsx";

import FavoritesPage from "./pages/FavoritesPage.jsx";
import BookingPage from "./pages/BookingPage.jsx";
import FaqPage from "./pages/FaqPage.jsx";

import WorkShopDetails from "./pages/WorkShopDetails";
import RegisterPage from "./pages/RegisterPage";
import ConfirmationPage from "./pages/ConfirmationPage";
import { workshops } from "./WorkShops";

function WorkshopFlow() {
 const location = useLocation();
const selectedWorkshop = location.state?.workshop;

const workShop = selectedWorkshop
  ? {
      ...selectedWorkshop,
      title: selectedWorkshop.name,
      price: selectedWorkshop.price ?? "غير محدد",
      seats: selectedWorkshop.seats ?? "غير محدد",
      rating: selectedWorkshop.rating ?? "غير محدد",
    }
  : workshops[0];
  const [page, setPage] = useState("details");
  const [booking, setBooking] = useState(null);

  function handleRegister(formData) {
    setBooking(formData);
    setPage("confirmation");
  }

  return (
    <div dir="rtl">
      <Header />

      {page === "details" && (
        <WorkShopDetails
          workShop={workShop}
          onRegister={() => setPage("register")}
        />
      )}

      {page === "register" && (
        <RegisterPage
          workShop={workShop}
          onSubmit={handleRegister}
          onBack={() => setPage("details")}
        />
      )}

      {page === "confirmation" && (
        <ConfirmationPage
          workShop={workShop}
          booking={booking}
        />
      )}

      <Footer />
    </div>
  );
}

function App() {
  return (
    <div dir="rtl">
      <Routes>

        <Route path="/" element={<Home />} />

        <Route
          path="/workshops/*"
          element={
            <>
              <WorkshopNavigation />

              <div className="max-w-[1200px] mx-auto pb-8">
                <Routes>
                  <Route index element={<AllWorkshops />} />
                  <Route path="city" element={<WorkshopsByCity />} />
                  <Route path="type" element={<WorkshopsByType />} />
                </Routes>
              </div>
            </>
          }
        />

        <Route path="/login" element={<Login />} />
        <Route path="/signup" element={<Signup />} />
        <Route path="/forgot-password" element={<ForgotPassword />} />

        <Route
          path="/favorites"
          element={
            <>
              <NavBar />
              <main className="min-h-screen px-10 py-10 bg-[#F6F0E7] text-[#49372F]">
                <FavoritesPage />
              </main>
              <Footer year={2026} />
            </>
          }
        />

        <Route
          path="/bookings"
          element={
            <>
              <NavBar />
              <main className="min-h-screen px-10 py-10 bg-[#F6F0E7] text-[#49372F]">
                <BookingPage />
              </main>
              <Footer year={2026} />
            </>
          }
        />

        <Route
          path="/faq"
          element={
            <>
              <NavBar />
              <main className="min-h-screen px-10 py-10 bg-[#F6F0E7] text-[#49372F]">
                <FaqPage />
              </main>
              <Footer year={2026} />
            </>
          }
        />

        <Route
          path="/profile"
          element={
            <>
              <Header />
              <Profile />
            </>
          }
        />

        <Route
          path="/workshop-details"
          element={<WorkshopFlow />}
        />

      </Routes>
    </div>
  );
}

export default App;
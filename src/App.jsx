import { useState } from "react";
import { BrowserRouter, Routes, Route, Navigate, useParams, useNavigate } from "react-router-dom";
import Header from "./components/Header";
import Footer from "./components/Footer";
import WorkShopDetails from "./pages/WorkShopDetails";
import RegisterPage from "./pages/RegisterPage";
import ConfirmationPage from "./pages/ConfirmationPage";
import { workshops } from "./WorkShops";

function WorkshopRoute() {
  const { id } = useParams();
  const navigate = useNavigate();
  const workShop = workshops.find((w) => w.id === Number(id));
  if (!workShop) return <p className="text-center my-10">الورشة غير موجودة</p>;
  return (
    <WorkShopDetails
      workShop={workShop}
      onRegister={() => navigate(`/register/${workShop.id}`)}
    />
  );
}

function RegisterRoute({ onBook }) {
  const { id } = useParams();
  const navigate = useNavigate();
  const workShop = workshops.find((w) => w.id === Number(id));
  if (!workShop) return <p className="text-center my-10">الورشة غير موجودة</p>;

  return (
    <RegisterPage
      workShop={workShop}
      onSubmit={(form) => {
        onBook(form);
        navigate("/confirmation");
      }}
      onBack={() => navigate(`/workshops/${workShop.id}`)}
    />
  );
}

export default function App() {
  const [booking, setBooking] = useState(null);

  return (
    <BrowserRouter>
      <Header />
      <Routes>
        <Route path="/" element={<Navigate to="/workshops/1" replace />} />
        <Route path="/workshops/:id" element={<WorkshopRoute />} />
        <Route path="/register/:id" element={<RegisterRoute onBook={setBooking} />} />
        <Route
          path="/confirmation"
          element={
            <ConfirmationPage
              workShop={workshops[0]}
              booking={booking}
              onBack={() => (window.location.href = "/workshops/1")}
            />
          }
        />
      </Routes>
      <Footer />
    </BrowserRouter>
  );
}
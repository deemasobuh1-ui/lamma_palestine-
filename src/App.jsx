import Header from "./components/Header.jsx";
import Footer from "./components/Footer.jsx";
import WorkShopDetails from "./pages/WorkShopDetails.jsx";
import RegisterPage from "./pages/RegisterPage.jsx";
import ConfirmationPage from "./pages/ConfirmationPage.jsx";
import { workshops } from "./WorkShops";
import { useState } from "react";

function App() {
    const [selectedIndex, setSelectedIndex] = useState(0);
    const workShop = workshops[selectedIndex] ?? workshops[0];
    const [page , setPage] = useState("details");
    const [booking , setBooking] = useState(null);

    function handleRegister(formData) {
        setBooking(formData);
        setPage("confirmation");
    }

    return (
        <div dir="rtl">
            <Header />
           {page === "details" && <WorkShopDetails workShop={workShop} onRegister={() => setPage("register")} />}
           {page === "register" && <RegisterPage workShop={workShop} onSubmit={handleRegister} onBack={() => setPage("details")} />}
           {page === "confirmation" && <ConfirmationPage workShop={workShop} booking={booking} />}
            <Footer />
        </div>
    );
}
export default App; 
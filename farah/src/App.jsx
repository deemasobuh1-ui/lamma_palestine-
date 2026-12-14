import { useState } from "react";
import Header from "./components/Header.jsx";
import Footer from "./components/Footer.jsx";
import FavoritesPage from "./components/FavoritesPage.jsx";
import BookingPage from "./components/BookingPage.jsx";
import FaqPage from "./components/FaqPage.jsx";




function App() {
  const [currentPage, setCurrentPage] = useState("favorites");

  function handleChangePage(page) {
    setCurrentPage(page);
  }

  return (
    <>
      <Header currentPage={currentPage} onChangePage={handleChangePage} />
      <main className="min-h-screen px-10 py-10">
        {currentPage === "favorites" && <FavoritesPage />}
        {currentPage === "bookings" && <BookingPage/>}
        {currentPage === "faq" && <FaqPage/>}
      </main>
      <Footer year={2026} />
    </>
  );
}
export default App;
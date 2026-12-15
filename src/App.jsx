import { Routes, Route } from "react-router-dom";
import Home from "./pages/Home.jsx";
import WorkshopNavigation from "./components/WorkshopNavigation.jsx";
import AllWorkshops from "./pages/AllWorkshops.jsx";
import WorkshopsByCity from "./pages/WorkshopsByCity.jsx";
import WorkshopsByType from "./pages/WorkshopsByType.jsx";
import BookingApp from "./BookingApp.jsx";
function App() {
  return (
    <div dir="rtl">
      <Routes>
        <Route path="/" element={<Home />} />
<Route path="/booking/*" element={<BookingApp />} />
        <Route path="/workshops/*" element={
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
        } />
      </Routes>
    </div>
  );
}

export default App;
import { Routes, Route, Navigate } from "react-router-dom";
import WorkshopNavigation from "./components/WorkshopNavigation.jsx";
import AllWorkshops from "./pages/AllWorkshops.jsx";
import WorkshopsByCity from "./pages/WorkshopsByCity.jsx";
import WorkshopsByType from "./pages/WorkshopsByType.jsx";
function App() {
  return (
    <div dir="rtl">
      <WorkshopNavigation />
      <div className="max-w-[1200px] mx-auto pb-8">

        <Routes>
          <Route path="/" element={<Navigate to="/workshops" replace />} />

          <Route path="/workshops" element={<AllWorkshops />} />
          <Route path="/workshops/city" element={<WorkshopsByCity />} />

          <Route path="/workshops/type" element={<WorkshopsByType />} />

        </Routes>
      </div>

      
    </div>
  );
}

export default App;
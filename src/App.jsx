import { useState } from "react";

import AllWorkshops from "./pages/AllWorkshops.jsx";
import WorkshopsByCity from "./pages/WorkshopsByCity.jsx";
import WorkshopsByType from "./pages/WorkshopsByType.jsx";

import WorkshopNavigation from "./components/WorkshopNavigation.jsx";

function App() {

  const [selectedPage, setSelectedPage] = useState("all");

  return (
    <div dir="rtl">

      <WorkshopNavigation
        selectedPage={selectedPage}
        onPageChange={setSelectedPage}
      />

      {selectedPage === "all" && <AllWorkshops />}

      {selectedPage === "city" && <WorkshopsByCity />}

      {selectedPage === "type" && <WorkshopsByType />}

    </div>
  );
}

export default App;
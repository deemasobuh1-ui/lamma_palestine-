import { useState } from "react";
import TeamWorkshopCard from "../components/TeamWorkshopCard.jsx";
import useFetch from "../hooks/useFetch.js";
function FavoritesPage() {
  let [selectedWorkshop, setSelectedWorkshop] = useState(null);
  let [favoriteOverrides, setFavoriteOverrides] = useState({});
  let { data: workshops, loading, error } = useFetch("https://6b0e67039c7de9cee4062b80.mockapi.io/workshops");
  function handleViewDetails(workshop) {
    setSelectedWorkshop(workshop);
  }

  return (
    <section>
      <div className="page-banner">
        <h2 className="text-3xl font-bold">ورشاتي المفضلة</h2>
        <p className="text-sm mt-2">كل الورش والتجارب اللي حازت على إعجابك، جمعناها بمكان واحد.</p>
      </div>

      {loading && <p>جاري تحميل الورش...</p>}
      {error && <p>{error}</p>}

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {!loading && !error && workshops.filter((workshop) => favoriteOverrides[workshop.id] ?? workshop.isFavorite).map((workshop) => (
          <TeamWorkshopCard
            key={workshop.id}
            workshop={workshop}
            onViewDetails={handleViewDetails}
            onFavoriteChange={(updatedWorkshop) => setFavoriteOverrides((current) => ({
              ...current,
              [updatedWorkshop.id]: updatedWorkshop.isFavorite,
            }))}
          />
        ))}
      </div>
      {selectedWorkshop && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 px-4" onClick={() => setSelectedWorkshop(null)}>
          <div role="dialog" aria-modal="true" aria-labelledby="favorite-dialog-title" className="w-full max-w-md rounded-2xl bg-white p-6 text-[#49372F] shadow-2xl" onClick={(event) => event.stopPropagation()}>
            <div className="mb-5 flex items-center justify-between">
              <h3 id="favorite-dialog-title" className="text-xl font-bold text-[#702D3D]">
                {"\u062a\u0641\u0627\u0635\u064a\u0644 \u0627\u0644\u0648\u0631\u0634\u0629"}
              </h3>
              <button className="text-2xl leading-none text-[#702D3D]" onClick={() => setSelectedWorkshop(null)} aria-label={"\u0625\u063a\u0644\u0627\u0642"}>{"\u00d7"}</button>
            </div>
            <div className="space-y-3 text-sm">
              <p>{"\u0627\u0644\u0648\u0631\u0634\u0629: " + selectedWorkshop.title}</p>
              <p>{"\u0627\u0644\u0645\u0643\u0627\u0646: " + selectedWorkshop.city}</p>
              <p>{"\u0627\u0644\u0645\u0648\u0639\u062f: " + selectedWorkshop.date}</p>
              <p>{"\u0627\u0644\u0633\u0639\u0631: " + selectedWorkshop.price + " \u0634\u064a\u0643\u0644"}</p>
            </div>
            <button className="main-btn mt-6 w-full" onClick={() => setSelectedWorkshop(null)}>
              {"\u0625\u063a\u0644\u0627\u0642"}
            </button>
          </div>
        </div>
      )}
    </section>
  );
}
export default FavoritesPage;
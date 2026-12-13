import useWorkshopFilter from "../hooks/useWorkshopFilter.js";
import FilterBar from "../components/FilterBar.jsx";
import WorkshopGrid from "../components/WorkshopGrid.jsx";
import EmptyResults from "../components/EmptyResults.jsx";
function WorkshopsContainer() {

 const {
  selectedCity,
  setSelectedCity,
  selectedType,
  setSelectedType,
  filteredWorkshops,
  handleReset
} = useWorkshopFilter("all", "all");

  return (
    <div dir="rtl">

      <h1 className="text-center text-3xl font-bold text-[#702D3D] p-5">
        اكتشف الورشات
      </h1>
      <FilterBar
  selectedCity={selectedCity}
  selectedType={selectedType}
  onCityChange={setSelectedCity}
  onTypeChange={setSelectedType}
  onReset={handleReset}
/>


      <p className="text-center p-2">
        عدد الورشات: {filteredWorkshops.length}
      </p>

     {filteredWorkshops.length === 0 ? (
       <EmptyResults />) : (<WorkshopGrid workshops={filteredWorkshops} />)
       }
    </div>
  );
}

export default WorkshopsContainer;
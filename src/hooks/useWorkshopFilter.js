import { useState, useEffect } from "react";

function useWorkshopFilter(initialCity, initialType) {
const [workshops, setWorkshops] = useState([]);
  const [selectedCity, setSelectedCity] = useState(initialCity);

  const [selectedType, setSelectedType] = useState(initialType);
  useEffect(() => {
  fetch("https://mocki.io/v1/f0a43a3c-e662-47fb-9fd6-01c84fb0f420")
    .then((response) => response.json())
    .then((data) => setWorkshops(data));
}, []);
  const filteredWorkshops = workshops.filter((workshop) =>
    (selectedCity === "all" || workshop.city === selectedCity) &&(selectedType === "all" || workshop.type === selectedType)
  );
  function handleReset() {
    setSelectedCity(initialCity); 
    setSelectedType(initialType);
  } 
  return {
    selectedCity,
    setSelectedCity,
    selectedType,
    setSelectedType,
    filteredWorkshops,
    handleReset
  };
}

export default useWorkshopFilter;
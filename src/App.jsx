import WorkshopCard from "./components/WorkshopCard.jsx";
import workshops from "./data/workshops.js";

function App() {
  return (
    <div>
      <h1>حرف فلسطين</h1>
      <WorkshopCard workshop={workshops[0]} />
    </div>
  );
}

export default App;
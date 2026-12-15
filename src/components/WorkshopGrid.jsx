import WorkshopCard from "./WorkshopCard.jsx";

function WorkshopGrid({ workshops }) {
  return (
    <div className="flex flex-wrap justify-center gap-5 p-5" dir="rtl">

      {workshops.map((workshop) => (
        <WorkshopCard
          key={workshop.id}
          workshop={workshop}
        />
      ))}

    </div>
  );
}

export default WorkshopGrid;
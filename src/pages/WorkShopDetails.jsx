import { cardClass, btnClass, textClass } from "../classes";

function WorkShopDetails({ workShop, onRegister }) {
  return (
    <section className={cardClass}>
      {workShop.image && (
        <div className="w-full max-w-[520px] aspect-[16/10] mx-auto mb-4 rounded-2xl overflow-hidden shadow-[0_8px_24px_rgba(0,0,0,0.08)]">
          <img className="w-full h-full object-cover block" src={workShop.image} alt={workShop.title} />
        </div>
      )}

      <h2 className="mt-0 mb-1.5 text-center text-rose-800 text-[26px] font-bold">
        {workShop.title}
      </h2>

      {workShop.description && (
        <p className={textClass}>التفاصيل: {workShop.description}</p>
      )}
      <p className={textClass}>المدينة: {workShop.city}</p>
      <p className={textClass}>اليوم: {workShop.date}</p>
      <p className={textClass}>المدة: {workShop.duration}</p>
      <p className={textClass}>السعر: {workShop.price}₪</p>
      <p className={textClass}>عدد المقاعد: {workShop.seats}</p>
      <p className={textClass}>التقييم: {workShop.rating}★</p>
      <button className={btnClass} onClick={onRegister}>
        انضمّي للمّتنا
      </button>
    </section>
  );
}

export default WorkShopDetails;

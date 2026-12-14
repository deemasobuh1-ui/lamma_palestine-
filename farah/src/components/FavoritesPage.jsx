import WorkshopCard from "./WorkshopCard.jsx";

function FavoritesPage() {
  const workshop1 = { title: "ورشة التطريز الفلسطيني", category: "تطريز", city: "نابلس - البلد القديمة",
    date: "السبت 9 يناير", hours: 3, seats: 8, price: 120, rating: 4.9, image: "/images/embroidery.jpg" };
  const workshop2 = { title: "صناعة الفخار على الدولاب", category: "فخار", city: "رام الله - وسط البلد",
    date: "الاحد 17 يناير", hours: 3, seats: 10, price: 150, rating: 4.8, image: "/images/pottery.jpg" };
  const workshop3 = { title: "صناعة الشموع المعطرة", category: "شموع", city: "بيت لحم - شارع النجمة",
    date: "الجمعة 8 يناير", hours: 2, seats: 6, price: 110, rating: 4.7, image: "/images/candles.jpg" };
  const workshop4 = { title: "مطبخنا الفلسطيني الأصيل", category: "طبخ", city: "طولكرم - بيت المونة",
    date: "الاحد 24 يناير", hours: 4, seats: 12, price: 180, rating: 5.0, image: "/images/cooking.jpg" };
  const workshop5 = { title: "رسم الطبيعة بالألوان المائية", category: "فنون تشكيلية", city: "الخليل - البلدة القديمة",
    date: "الثلاثاء 19 يناير", hours: 2, seats: 5, price: 95, rating: 4.8, image: "/images/painting.jpg" };
  const workshop6 = { title: "حياكة القش والمكرمية", category: "حرف يدوية", city: "جنين - قرية برقين",
    date: "الأربعاء 13 يناير", hours: 3, seats: 7, price: 130, rating: 4.9, image: "/images/weaving.jpg" };
    const workshop7 = { title: "صناعة الصابون النابلسي", category: "صابون ", city: "نابلس - البلد القديمة",
    date: "الجمعة 29 يناير", hours: 2, seats: 2, price: 70, rating: 4.2, image: "/images/soap.jpg" };
    const workshop8 = { title: "صناعة الحرف اليدوية", category: "حرف ", city: "بيت لحم ",
    date: "الخميس 28 يناير", hours: 1, seats: 4, price: 50, rating: 4, image: "/images/handicrafts.jpg" };


  function handleViewDetails(workshop) {
    alert("الورشة: " + workshop.title + "\nالمكان: " + workshop.city +
      "\nالموعد: " + workshop.date + "\nالسعر: " + workshop.price + " شيكل");
  }

  return (
    <section>
      <div className="page-banner">
        <h2 className="text-3xl font-bold">ورشاتي المفضلة</h2>
        <p className="text-sm mt-2">كل الورش والتجارب اللي حازت على إعجابك، جمعناها بمكان واحد.</p>
      </div>

      <div className="grid grid-cols-3 gap-6">
        <WorkshopCard workshop={workshop1} onViewDetails={handleViewDetails} />
        <WorkshopCard workshop={workshop2} onViewDetails={handleViewDetails} />
        <WorkshopCard workshop={workshop3} onViewDetails={handleViewDetails} />
        <WorkshopCard workshop={workshop4} onViewDetails={handleViewDetails} />
        <WorkshopCard workshop={workshop5} onViewDetails={handleViewDetails} />
        <WorkshopCard workshop={workshop6} onViewDetails={handleViewDetails} />
        <WorkshopCard workshop={workshop7} onViewDetails={handleViewDetails} />
        <WorkshopCard workshop={workshop8} onViewDetails={handleViewDetails} />
      </div>
    </section>
  );
}
export default FavoritesPage;
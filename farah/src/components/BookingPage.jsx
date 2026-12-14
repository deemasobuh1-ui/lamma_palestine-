import { useState } from "react";
import BookingCard from "../components/BookingCard.jsx";

function BookingsPage() {
  const [activeTab, setActiveTab] = useState("upcoming");

  const booking1 = { code: "LMT-2026-4812", title: "ورشة التطريز الفلسطيني - نابلس", category: "تطريز",
    provider: "أمينة الشكعة", place: "نابلس - البلدة القديمة", date: "السبت 24 مايو", time: "10:00 صباحاً",
    people: 2, total: 240, status: "مؤكد", type: "upcoming", image: "/images/embroidery.jpg" };
  const booking2 = { code: "LMT-2026-4905", title: "صناعة الشموع - رام الله", category: "شموع",
    provider: "لينا خوري", place: "رام الله - حي الطيرة", date: "الجمعة 30 مايو", time: "4:00 عصراً",
    people: 1, total: 110, status: "قيد التأكيد", type: "upcoming", image: "/images/candles.jpg" };
  const booking3 = { code: "LMT-2026-3710", title: "صناعة الفخار على الدولاب", category: "فخار",
    provider: "سامي عودة", place: "رام الله - وسط البلد", date: "السبت 12 أبريل", time: "11:00 صباحاً",
    people: 1, total: 150, status: "منتهي", type: "past", image: "/images/pottery.jpg" };
  const booking4 = { code: "LMT-2026-3988", title: "مطبخنا الفلسطيني الأصيل", category: "طبخ",
    provider: "أم محمد", place: "طولكرم - بيت المونة", date: "السبت 3 مايو", time: "1:00 ظهراً",
    people: 3, total: 540, status: "ملغى", type: "cancelled", image: "/images/cooking.jpg" };

  function handleViewDetails(booking) {
    alert("رقم الحجز: " + booking.code + "\nالورشة: " + booking.title +
      "\nالتاريخ: " + booking.date + "\nالمبلغ: " + booking.total + " شيكل");
  }

  function handleEdit(booking) {
    alert("سيتم التواصل معك لتعديل موعد حجز " + booking.title);
  }

  function handleCancel(booking) {
    alert("تم إرسال طلب إلغاء الحجز رقم " + booking.code);
  }

  return (
    <section>
      <div className="page-banner">
        <h2 className="text-3xl font-bold">حجوزاتي</h2>
        <p className="text-sm mt-2">كل تجاربك وورشاتك القادمة في مكان واحد.</p>
      </div>

      <div className="flex gap-3 mb-8">
        <button className={activeTab === "upcoming" ? "tab active" : "tab"}
          onClick={() => setActiveTab("upcoming")}>الحجوزات القادمة (2)</button>
        <button className={activeTab === "past" ? "tab active" : "tab"}
          onClick={() => setActiveTab("past")}>الحجوزات السابقة (1)</button>
        <button className={activeTab === "cancelled" ? "tab active" : "tab"}
          onClick={() => setActiveTab("cancelled")}>الحجوزات الملغاة (1)</button>
      </div>

      <div className="grid grid-cols-2 gap-6">
        {activeTab === "upcoming" && (
          <>
            <BookingCard booking={booking1} onViewDetails={handleViewDetails} onEdit={handleEdit} onCancel={handleCancel} />
            <BookingCard booking={booking2} onViewDetails={handleViewDetails} onEdit={handleEdit} onCancel={handleCancel} />
          </>
        )}
        {activeTab === "past" && (
          <BookingCard booking={booking3} onViewDetails={handleViewDetails} />
        )}
        {activeTab === "cancelled" && (
          <BookingCard booking={booking4} onViewDetails={handleViewDetails} />
        )}
      </div>
    </section>
  );
}
export default BookingsPage;
import { useState } from "react";
import BookingCard from "../components/BookingCard.jsx";
import useFetch from "../hooks/useFetch.js";

function BookingsPage() {
  let [activeTab, setActiveTab] = useState("upcoming");
  let [dialog, setDialog] = useState(null);
  let { data: workshops, loading, error } = useFetch("https://6b0e67039c7de9cee4062b80.mockapi.io/workshops");
  let upcomingCount = workshops.filter((workshop) => workshop.bookingType === "upcoming").length;
  let pastCount = workshops.filter((workshop) => workshop.bookingType === "past").length;
  let cancelledCount = workshops.filter((workshop) => workshop.bookingType === "cancelled").length;
  let filteredWorkshops = workshops.filter((workshop) => workshop.bookingType === activeTab);

  function handleViewDetails(booking) {
    setDialog({ type: "details", booking });
  }

  function handleEdit(booking) {
    setDialog({
      type: "message",
      title: "\u062a\u0639\u062f\u064a\u0644 \u0645\u0648\u0639\u062f \u0627\u0644\u062d\u062c\u0632",
      message: "\u0633\u064a\u062a\u0645 \u0627\u0644\u062a\u0648\u0627\u0635\u0644 \u0645\u0639\u0643 \u0644\u062a\u0639\u062f\u064a\u0644 \u0645\u0648\u0639\u062f \u062d\u062c\u0632 " + booking.title,
    });
  }

  function handleCancel(booking) {
    setDialog({
      type: "message",
      title: "\u0625\u0644\u063a\u0627\u0621 \u0627\u0644\u062d\u062c\u0632",
      message: "\u062a\u0645 \u0625\u0631\u0633\u0627\u0644 \u0637\u0644\u0628 \u0625\u0644\u063a\u0627\u0621 \u0627\u0644\u062d\u062c\u0632 \u0631\u0642\u0645 " + booking.code,
    });
  }

  return (
    <section>
      <div className="page-banner">
        <h2 className="text-3xl font-bold">حجوزاتي</h2>
        <p className="text-sm mt-2">كل تجاربك وورشاتك القادمة في مكان واحد.</p>
      </div>

      <div className="flex flex-wrap gap-3 mb-8">
        <button className={activeTab === "upcoming" ? "tab active" : "tab"}
          onClick={() => setActiveTab("upcoming")}>الحجوزات القادمة ({upcomingCount})</button>
        <button className={activeTab === "past" ? "tab active" : "tab"}
          onClick={() => setActiveTab("past")}>الحجوزات السابقة ({pastCount})</button>
        <button className={activeTab === "cancelled" ? "tab active" : "tab"}
          onClick={() => setActiveTab("cancelled")}>الحجوزات الملغاة ({cancelledCount})</button>
      </div>

      {loading && <p>جاري تحميل الحجوزات...</p>}
      {error && <p>{error}</p>}

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-5xl mx-auto">
        {!loading && !error && filteredWorkshops.map((workshop) => (
          <BookingCard key={workshop.id} booking={workshop} onViewDetails={handleViewDetails} onEdit={handleEdit} onCancel={handleCancel} />
        ))}
      </div>
      {dialog && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 px-4" onClick={() => setDialog(null)}>
          <div role="dialog" aria-modal="true" aria-labelledby="booking-dialog-title" className="w-full max-w-md rounded-2xl bg-white p-6 text-[#49372F] shadow-2xl" onClick={(event) => event.stopPropagation()}>
            <div className="mb-5 flex items-center justify-between">
              <h3 id="booking-dialog-title" className="text-xl font-bold text-[#702D3D]">
                {dialog.type === "details" ? "\u062a\u0641\u0627\u0635\u064a\u0644 \u0627\u0644\u062d\u062c\u0632" : dialog.title}
              </h3>
              <button className="text-2xl leading-none text-[#702D3D]" onClick={() => setDialog(null)} aria-label={"\u0625\u063a\u0644\u0627\u0642"}>{"\u00d7"}</button>
            </div>
            {dialog.type === "details" ? (
              <div className="space-y-3 text-sm">
                <p>{"\u0631\u0642\u0645 \u0627\u0644\u062d\u062c\u0632: " + dialog.booking.code}</p>
                <p>{"\u0627\u0644\u0648\u0631\u0634\u0629: " + dialog.booking.title}</p>
                <p>{"\u0627\u0644\u062a\u0627\u0631\u064a\u062e: " + dialog.booking.date}</p>
                <p>{"\u0627\u0644\u0645\u0628\u0644\u063a: " + dialog.booking.total + " \u0634\u064a\u0643\u0644"}</p>
              </div>
            ) : (
              <p className="text-sm leading-7">{dialog.message}</p>
            )}
            <button className="main-btn mt-6 w-full" onClick={() => setDialog(null)}>
              {"\u0625\u063a\u0644\u0627\u0642"}
            </button>
          </div>
        </div>
      )}
    </section>
  );
}
export default BookingsPage;
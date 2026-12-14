function BookingCard({ booking, onViewDetails, onEdit, onCancel }) {
  return (
    <div className="bg-white rounded-2xl overflow-hidden shadow">
      <div className="relative">
        <img src={booking.image} alt={booking.title} className="w-full h-52 object-cover" />
        <span className="absolute top-3 right-3 bg-[#702D3D] text-white text-xs px-3 py-1 rounded-full">
          {booking.category}
        </span>
        <span className={booking.status === "مؤكد" ? "status confirmed" : "status"}>
          {booking.status}
        </span>
      </div>

      <div className="p-5">
        <div className="flex justify-between items-start">
          <div>
            <h3 className="font-bold text-lg">{booking.title}</h3>
            <p className="text-xs text-[#B66B70]">مقدمة الورشة: {booking.provider}</p>
          </div>
          <span className="text-xs bg-[#F6F0E7] px-2 py-1 rounded">#{booking.code}</span>
        </div>

        <div className="border-t border-[#D9C6AA] mt-4 pt-3 grid grid-cols-2 gap-2 text-sm">
          <p>المكان: {booking.place}</p>
          <p>التاريخ: {booking.date}</p>
          <p>الوقت: {booking.time}</p>
          <p>عدد المشاركين: {booking.people}</p>
        </div>

        <div className="flex justify-between bg-[#F6F0E7] rounded-lg px-4 py-3 mt-4">
          <span className="text-sm">المبلغ الإجمالي</span>
          <span className="font-bold text-[#702D3D]">{booking.total} ₪</span>
        </div>

        <div className="flex gap-2 mt-4">
          <button className="main-btn flex-1" onClick={() => onViewDetails(booking)}>
            عرض التفاصيل
          </button>
          {booking.type === "upcoming" && (
            <>
              <button className="outline-btn" onClick={() => onEdit(booking)}>تعديل موعد الحجز</button>
              <button className="outline-btn" onClick={() => onCancel(booking)}>إلغاء الحجز</button>
            </>
          )}
        </div>
      </div>
    </div>
  );
}
export default BookingCard;
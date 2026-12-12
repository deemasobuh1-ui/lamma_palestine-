function WorkshopNavigation({ selectedPage, onPageChange }) {
  return (
    <div className="flex flex-wrap justify-center gap-5 p-5" dir="rtl">

      <button
        onClick={() => onPageChange("all")}
        className={`rounded-lg p-3 ${
          selectedPage === "all"
            ? "bg-[#702D3D] text-white"
            : "bg-white text-[#702D3D]"
        }`}
      >
        جميع الورشات
      </button>

      <button
        onClick={() => onPageChange("city")}
        className={`rounded-lg p-3 ${
          selectedPage === "city"
            ? "bg-[#702D3D] text-white"
            : "bg-white text-[#702D3D]"
        }`}
      >
        حسب المدينة
      </button>

      <button
        onClick={() => onPageChange("type")}
        className={`rounded-lg p-3 ${
          selectedPage === "type"
            ? "bg-[#702D3D] text-white"
            : "bg-white text-[#702D3D]"
        }`}
      >
        حسب النوع
      </button>

    </div>
  );
}

export default WorkshopNavigation;
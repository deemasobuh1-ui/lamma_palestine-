function WorkshopNavigation({ selectedPage, onPageChange }) {
  return (
    <div className="flex flex-wrap justify-center gap-8 p-5 border-b border-[#D9C6AA]" dir="rtl">

      <button
        onClick={() => onPageChange("all")}
        className={`p-2 text-[#702D3D] ${
          selectedPage === "all"
            ? "font-bold border-b-2 border-[#702D3D]"
            : ""
        }`}
      >
        جميع الورشات
      </button>

      <button
        onClick={() => onPageChange("city")}
        className={`p-2 text-[#702D3D] ${
          selectedPage === "city"
            ? "font-bold border-b-2 border-[#702D3D]"
            : ""
        }`}
      >
        حسب المدينة
      </button>

      <button
        onClick={() => onPageChange("type")}
        className={`p-2 text-[#702D3D] ${
          selectedPage === "type"
            ? "font-bold border-b-2 border-[#702D3D]"
            : ""
        }`}
      >
        حسب النوع
      </button>

    </div>
  );
}

export default WorkshopNavigation;
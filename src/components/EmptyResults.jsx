function EmptyResults() {
  return (
    <div className="border border-[#D9C6AA] rounded-xl m-5 p-8 text-center">

      <h2 className="text-xl font-bold text-[#702D3D]">
        لا توجد ورشات مطابقة لاختياراتك
      </h2>

      <p className="mt-2 text-[#49372F]">
        يرجى اختيار مدينة أو نوع حرفة آخر
      </p>

    </div>
  );
}

export default EmptyResults;
function Header ({currentPage, onChangePage}){
    return (<header className="bg-[#F6F0E7] border-b border-[#D9C6AA] px-10 py-4 flex justify-between items-center">
        <div>
            <h1 className="text-3xl font-bold text-[#702D3D]">لمّة</h1>
            <p className="text-xs">تجارب بتجمعنا</p>
        </div>

<nav className="flex gap-6 text-sm">
        <a href="#" className="nav-link">الرئيسية</a>
        <button
          className={currentPage === "bookings" ? "nav-link active" : "nav-link"}
          onClick={() => onChangePage("bookings")}>
          حجوزاتي
        </button>
        <button
          className={currentPage === "favorites" ? "nav-link active" : "nav-link"}
          onClick={() => onChangePage("favorites")}>
          المفضلة
        </button>
        <button
          className={currentPage === "faq" ? "nav-link active" : "nav-link"}
          onClick={() => onChangePage("faq")}>
          الأسئلة الشائعة
        </button>
        <a href="#" className="nav-link">تواصل معنا</a>
      </nav>

      <button className="bg-[#702D3D] text-white px-5 py-2 rounded-full text-sm">
        تسجيل الدخول
      </button>
    </header>
  );
}
export default Header;
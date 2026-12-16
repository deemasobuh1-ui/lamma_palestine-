import { Link, NavLink } from "react-router-dom";

function NavBar() {
  return (
    <header className="bg-[#F6F0E7] border-b border-[#D9C6AA] px-10 py-4 flex flex-wrap gap-4 justify-between items-center">
      <div>
        <h1 className="text-3xl font-bold text-[#702D3D]">لمّة</h1>
        <p className="text-xs">تجارب بتجمعنا</p>
      </div>

      <nav className="flex flex-wrap gap-6 text-sm">
        <Link to="/" className="nav-link">الرئيسية</Link>
        <NavLink to="/bookings" className={({ isActive }) => isActive ? "nav-link active" : "nav-link"}>
          حجوزاتي
        </NavLink>
        <NavLink to="/favorites" className={({ isActive }) => isActive ? "nav-link active" : "nav-link"}>
          المفضلة
        </NavLink>
        <NavLink to="/faq" className={({ isActive }) => isActive ? "nav-link active" : "nav-link"}>
          الأسئلة الشائعة
        </NavLink>
      </nav>

      <Link to="/login" className="bg-[#702D3D] text-white px-5 py-2 rounded-full text-sm">
        تسجيل الدخول
      </Link>
    </header>
  );
}
export default NavBar;

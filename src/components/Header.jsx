import logo from "../assets/logo.png";
import { NavLink } from "react-router-dom";

const base = "pb-1 border-b-2 no-underline";

function Header() {
  const cls = ({ isActive }) =>
    `${base} ${isActive ? "text-rose-800 border-rose-800" : "text-stone-800 border-transparent hover:text-rose-800 hover:border-rose-800"}`;

  return (
    <header className="bg-stone-100 border-b border-stone-300 px-4 py-4 md:px-[88px] flex flex-col sm:flex-row gap-3 sm:justify-between items-center">
      <img className="h-[70px] block" src={logo} alt="Logo" />
      <nav className="flex gap-7">
        <NavLink to="/workshops/1" className={cls}>الورشة</NavLink>
        <NavLink to="/register/1" className={cls}>تسجيل</NavLink>
      </nav>
    </header>
  );
}

export default Header;
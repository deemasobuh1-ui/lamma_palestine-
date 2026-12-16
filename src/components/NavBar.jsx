import { Link } from "react-router-dom";

function NavBar() {
  return (
    <header className="bg-[#f8eee2] border-b border-[#ead9c5]">
      <div className="max-w-6xl mx-auto px-5 py-4 flex justify-between items-center">
        <Link to="/" className="text-2xl font-black">
          {"\u0644\u0645\u0651\u0629"}
          <span className="block text-xs font-semibold text-[#8a5a52]">
            {"\u062a\u062c\u0627\u0631\u0628 \u0628\u062a\u062c\u0645\u0639\u0646\u0627"}
          </span>
        </Link>

        <nav className="flex gap-7 font-bold">
          <Link to="/">{"\u0627\u0644\u0631\u0626\u064a\u0633\u064a\u0629"}</Link>
          <Link to="/workshops/city">{"\u0627\u0644\u0645\u062f\u0646"}</Link>
          <Link to="/workshops">{"\u0627\u0644\u0648\u0631\u0634\u0627\u062a"}</Link>
          <Link to="/favorites">{"\u0627\u0644\u0645\u0641\u0636\u0644\u0629"}</Link>
          <Link to="/bookings">{"\u062d\u062c\u0648\u0632\u0627\u062a\u064a"}</Link>
          <Link to="/faq">{"\u0627\u0644\u0623\u0633\u0626\u0644\u0629 \u0627\u0644\u0634\u0627\u0626\u0639\u0629"}</Link>
          <a href="/#about">{"\u0639\u0646 \u0644\u0645\u0651\u0629"}</a>
          <a href="/#contact">{"\u062a\u0648\u0627\u0635\u0644 \u0645\u0639\u0646\u0627"}</a>
        </nav>

        <Link to="/login" className="bg-[#632c35] text-white px-6 py-3 rounded-full font-bold hover:bg-[#85434b] transition">
          {"\u062a\u0633\u062c\u064a\u0644 \u0627\u0644\u062f\u062e\u0648\u0644"}
        </Link>
      </div>
    </header>
  );
}

export default NavBar;

import logo from "../assets/logo.png";
import SocialIcons from "./SocialIcons";

function Footer() {
  return (
    <footer className="relative overflow-hidden mt-12 pt-[46px] pb-[18px] text-stone-50 bg-[url('./assets/footer-torn.png')] bg-cover bg-top bg-no-repeat">
      <div className="flex flex-col md:flex-row justify-between items-center gap-6 px-5 md:px-[88px] py-[18px] text-center md:text-start">
        <img className="h-12 w-auto brightness-0 invert" src={logo} alt="Logo" />

        <div className="flex items-center gap-3.5 text-sm whitespace-nowrap">
          <a className="text-paper no-underline hover:underline" href="#">الرئيسية</a>
          <span className="opacity-50">|</span>
          <a className="text-paper no-underline hover:underline" href="#">عنا</a>
          <span className="opacity-50">|</span>
          <a className="text-paper no-underline hover:underline" href="#">تواصل معنا</a>
        </div>

        <div className="flex flex-col items-center md:items-start gap-1.5">
          <SocialIcons />
          <p className="m-0 text-[11px] opacity-85">© 2026 جميع الحقوق محفوظة</p>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
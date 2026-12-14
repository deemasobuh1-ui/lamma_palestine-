import logo from "../assets/logo.png";

function Header() {
    return (
        <header>
        <div className="logo">
        <img src={logo} alt="لمّة - تجارب تجمعنا" />
        </div>
        <nav>
        <a href="#" className="active">الرئيسية</a>
        <a href="#">عنّا</a>
        <a href="#">تواصل معنا</a>
        </nav>
        </header>
     );
}
export default Header;
function Footer({ year }) {
  return (
    <footer className="bg-[#702D3D] text-white px-10 py-6 flex justify-between items-center">
      <div>
        <h2 className="text-2xl font-bold">لمّة</h2>
        <p className="text-xs">تجارب بتجمعنا</p>
      </div>
      <p className="text-sm">الرئيسية | عنا | الأسئلة الشائعة | تواصل معنا</p>
      <p className="text-xs">© {year} لمّة. جميع الحقوق محفوظة.</p>
    </footer>
  );
}
export default Footer;
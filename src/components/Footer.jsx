function Footer({ year = 2026 }) {
  return (
    <footer id="contact" className="bg-[#632c35] text-[#fffaf4] py-12 mt-16" dir="rtl">
      <div className="max-w-6xl mx-auto px-6 text-center">
        <h2 className="text-3xl font-black mb-4">{"\u062a\u0648\u0627\u0635\u0644\u0648\u0627 \u0645\u0639\u0646\u0627"}</h2>
        <p className="text-lg mb-4">
          {"\u0639\u0646\u062f\u0643\u0645 \u0627\u0633\u062a\u0641\u0633\u0627\u0631 \u0623\u0648 \u0627\u0642\u062a\u0631\u0627\u062d\u061f \u062a\u0648\u0627\u0635\u0644\u0648\u0627 \u0645\u0639\u0646\u0627!"}
        </p>
        <a href="mailto:Lamma.ps@gmail.com" className="inline-block bg-[#f5e9d9] text-[#632c35] px-6 py-3 rounded-full font-bold hover:bg-white transition">
          {"\u0631\u0627\u0633\u0644\u0648\u0646\u0627 \u0639\u0628\u0631 \u0627\u0644\u0628\u0631\u064a\u062f \u0627\u0644\u0625\u0644\u0643\u062a\u0631\u0648\u0646\u064a"}
        </a>
        <p className="mt-3 text-sm text-[#f5d9c5]">Lamma.ps@gmail.com</p>
        <p className="text-sm text-[#f5d9c5]">
          {"\u0644\u0645\u0651\u0629 | \u062a\u062c\u0627\u0631\u0628 \u0628\u062a\u062c\u0645\u0639\u0646\u0627"}
        </p>
        <div className="border-t border-[#ffffff33] mt-8 pt-5 text-sm">
          © {year} {"\u0644\u0645\u0651\u0629 - \u062c\u0645\u064a\u0639 \u0627\u0644\u062d\u0642\u0648\u0642 \u0645\u062d\u0641\u0648\u0638\u0629"}
        </div>
      </div>
    </footer>
  );
}

export default Footer;

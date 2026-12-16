import { useState } from "react";
import FaqItem from "../components/FaqItem.jsx";
import useFetch from "../hooks/useFetch.js";
function FaqPage() {
  let [searchText, setSearchText] = useState("");
  let [selectedCategory, setSelectedCategory] = useState("الكل");

  let { data: faqs, loading, error } = useFetch("https://6b0e67039c7de9cee4062b80.mockapi.io/faqs");

  function handleSearch(event) {
    setSearchText(event.target.value);
  }

  function handleContact() {
    alert("رح نحوّلك لصفحة تواصل معنا");
  }

  return (
    <section>
      <div className="page-banner">
        <h2 className="text-3xl font-bold">كيف ممكن نساعدك؟</h2>
        <p className="text-sm mt-2">جمعنالك أهم الأسئلة والإجابات عشان تكون تجربتك معنا أسهل.</p>
        <input
          type="text"
          placeholder="ابحث عن سؤالك..."
          className="bg-white w-full max-w-md mt-4 px-5 py-3 rounded-full border border-[#D9C6AA]"
          onChange={handleSearch}
        />
      </div>

      <div className="flex flex-wrap gap-3 mb-8">
        <button className={selectedCategory === "الكل" ? "tab active" : "tab"}
          onClick={() => setSelectedCategory("الكل")}>جميع الأسئلة</button>
        <button className={selectedCategory === "الحجوزات" ? "tab active" : "tab"}
          onClick={() => setSelectedCategory("الحجوزات")}>الحجوزات</button>
        <button className={selectedCategory === "الدفع" ? "tab active" : "tab"}
          onClick={() => setSelectedCategory("الدفع")}>الدفع</button>
        <button className={selectedCategory === "إلغاء الحجز" ? "tab active" : "tab"}
          onClick={() => setSelectedCategory("إلغاء الحجز")}>إلغاء الحجز</button>
        <button className={selectedCategory === "الورش" ? "tab active" : "tab"}
          onClick={() => setSelectedCategory("الورش")}>الورش والتجارب</button>
        <button className={selectedCategory === "مقدمو الورش" ? "tab active" : "tab"}
          onClick={() => setSelectedCategory("مقدمو الورش")}>مقدمو الورش</button>
      </div>

      {loading && <p>جاري تحميل الأسئلة...</p>}
      {error && <p>{error}</p>}

      {!loading && !error && faqs.map((faq, index) => (
        <FaqItem
          key={faq.id}
          number={index + 1}
          category={faq.category}
          question={faq.question}
          answer={faq.answer}
          startOpen={index === 0}
          searchText={searchText}
          selectedCategory={selectedCategory}
        />
      ))}

      <div className="page-banner flex justify-between items-center mt-8">
        <div>
          <h3 className="text-xl font-bold">ما لقيت جواب سؤالك؟</h3>
          <p className="text-sm mt-1">إحنا هون لمساعدتك! تواصل معنا وراح نكون سعداء بمساعدتك.</p>
        </div>
        <button className="main-btn" onClick={handleContact}>تواصل معنا</button>
      </div>
    </section>
  );
}
export default FaqPage;
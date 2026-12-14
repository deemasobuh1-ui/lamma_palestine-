import { useState } from "react";
import FaqItem from "./FaqItem.jsx";

function FaqPage() {
  const [searchText, setSearchText] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("الكل");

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

      <FaqItem number={1} category="الحجوزات" startOpen={true}
        question="كيف ممكن أحجز ورشة من خلال لمّة؟"
        answer="اختار الورشة اللي بتناسبك، وافتح صفحة تفاصيلها، وحدد الموعد وعدد المشاركين، وبعدها أكمل خطوات الحجز لتأكيد مشاركتك."
        searchText={searchText} selectedCategory={selectedCategory} />
      <FaqItem number={2} category="الحجوزات"
        question="هل لازم أعمل حساب عشان أحجز؟"
        answer="آه، لازم يكون عندك حساب عشان نقدر نحفظ حجوزاتك ونتواصل معك بخصوصها."
        searchText={searchText} selectedCategory={selectedCategory} />
      <FaqItem number={3} category="الحجوزات"
        question="كيف بعرف إذا تم تأكيد حجزي؟"
        answer="بتلاقي حالة الحجز بصفحة حجوزاتي، ولما يتأكد بتصير الحالة مؤكد."
        searchText={searchText} selectedCategory={selectedCategory} />
      <FaqItem number={4} category="إلغاء الحجز"
        question="هل بقدر ألغي أو أعدل حجزي؟"
        answer="آه، من صفحة حجوزاتي بتقدر تعدل الموعد أو تلغي الحجز قبل موعد الورشة."
        searchText={searchText} selectedCategory={selectedCategory} />
      <FaqItem number={5} category="الدفع"
        question="شو طرق الدفع المتاحة؟"
        answer="بتقدر تدفع نقداً بالورشة أو عن طريق البطاقة البنكية."
        searchText={searchText} selectedCategory={selectedCategory} />
      <FaqItem number={6} category="الدفع"
        question="هل الأسعار تشمل المواد والأدوات المستخدمة بالورشة؟"
        answer="آه، سعر الورشة بيشمل كل المواد والأدوات اللي رح تحتاجها."
        searchText={searchText} selectedCategory={selectedCategory} />
      <FaqItem number={7} category="الورش"
        question="كيف بعرف موقع الورشة؟"
        answer="موقع الورشة مكتوب بصفحة تفاصيلها، وكمان بصفحة حجوزاتي بعد ما تحجز."
        searchText={searchText} selectedCategory={selectedCategory} />
      <FaqItem number={8} category="الحجوزات"
        question="هل بقدر أحجز لأكثر من شخص؟"
        answer="آه، وقت الحجز بتختار عدد المشاركين، حسب المقاعد المتبقية."
        searchText={searchText} selectedCategory={selectedCategory} />
      <FaqItem number={9} category="الورش"
        question="كيف بقدر أضيف ورشة للمفضلة؟"
        answer="اكبس على شكل القلب الموجود على صورة الورشة، وبتنضاف لصفحة المفضلة."
        searchText={searchText} selectedCategory={selectedCategory} />
      <FaqItem number={10} category="مقدمو الورش"
        question="كيف بقدر أضيف ورشتي على لمّة؟"
        answer="تواصل معنا من صفحة تواصل معنا، وفريقنا رح يساعدك تضيف ورشتك."
        searchText={searchText} selectedCategory={selectedCategory} />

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
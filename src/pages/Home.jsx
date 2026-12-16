import NavBar from "../components/NavBar.jsx";
import Footer from "../components/Footer.jsx";
function App() {
  return (
    <div dir="rtl" className="min-h-screen bg-[#f5e9d9] text-[#632c35]">

      
      <NavBar />

      <main className="max-w-6xl mx-auto px-5 py-12">

        <section className="grid md:grid-cols-2 gap-10 items-center">

          <div>
            <p className="text-[#a66b55] font-bold mb-3">
              اكتشفوا فلسطين بطريقة مختلفة
            </p>

            <h1 className="text-4xl md:text-5xl font-black leading-tight mb-6">
              كل تجربة إلها حكاية،
              <span className="block text-[#a65b54]">
                وكل لمّة إلها ذكرى.
              </span>
            </h1>

            <p className="text-lg leading-8 mb-8 text-[#80534c]">
              اكتشفوا أجمل الورشات والتجارب في فلسطين،
              وتعلموا مهارات جديدة وعيشوا لحظات بتجمعنا.
            </p>

            <a
              href="#workshops"
              className="inline-block bg-[#632c35] text-white px-8 py-3 rounded-full font-bold hover:bg-[#85434b] transition"
            >
              اكتشفوا الورشات
            </a>
          </div>

          <div>
            <img
              src="/main.png"
              alt="تجارب وورشات لمّة"
              className="w-full h-80 md:h-96 object-cover rounded-3xl shadow-lg"
            />
          </div>

        </section>

      </main>

      <section id="cities" className="max-w-6xl mx-auto px-5 py-12">

        <div className="text-center mb-10">
          <p className="text-[#a66b55] font-bold mb-2">
            من شمال فلسطين لجنوبها
          </p>

          <h2 className="text-3xl font-black mb-3">
            اكتشف المدن الفلسطينية
          </h2>

          <p className="text-[#80534c]">
            اختاروا مدينتكم واكتشفوا التجارب والورشات القريبة منكم.
          </p>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 gap-6">

          <div className="bg-white rounded-2xl overflow-hidden shadow-md">
            <img src="/nablus.png" alt="نابلس" className="w-full h-48 object-cover" />
            <h3 className="text-xl font-bold text-center py-4">نابلس</h3>
          </div>

          <div className="bg-white rounded-2xl overflow-hidden shadow-md">
            <img src="/tulkarm.jpg" alt="طولكرم" className="w-full h-48 object-cover" />
            <h3 className="text-xl font-bold text-center py-4">طولكرم</h3>
          </div>

          <div className="bg-white rounded-2xl overflow-hidden shadow-md">
            <img src="/ramallah.png" alt="رام الله" className="w-full h-48 object-cover" />
            <h3 className="text-xl font-bold text-center py-4">رام الله</h3>
          </div>

          <div className="bg-white rounded-2xl overflow-hidden shadow-md">
            <img src="/bethlehem.png" alt="بيت لحم" className="w-full h-48 object-cover" />
            <h3 className="text-xl font-bold text-center py-4">بيت لحم</h3>
          </div>

          <div className="bg-white rounded-2xl overflow-hidden shadow-md">
            <img src="/hebron.png" alt="الخليل" className="w-full h-48 object-cover" />
            <h3 className="text-xl font-bold text-center py-4">الخليل</h3>
          </div>

          <div className="bg-white rounded-2xl overflow-hidden shadow-md">
            <img src="/quds.jpg" alt="القدس" className="w-full h-48 object-cover" />
            <h3 className="text-xl font-bold text-center py-4">القدس</h3>
          </div>

        </div>
      </section>

      <section id="workshops" className="max-w-6xl mx-auto px-5 py-16">

        <div className="text-center mb-10">
          <p className="text-[#a66b55] font-bold mb-2">
            تعلموا وجربوا أشياء جديدة
          </p>

          <h2 className="text-3xl font-black mb-3">
            اكتشفوا أنواع الورشات
          </h2>

          <p className="text-[#80534c]">
            اختاروا المجال اللي بتحبوه وابدؤوا تجربتكم الجديدة.
          </p>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-6">

          <div className="bg-[#fffaf4] rounded-2xl overflow-hidden shadow-md hover:shadow-xl transition">
            <img src="/تطريز.png" alt="التطريز" className="w-full h-44 object-cover" />
            <h3 className="text-lg font-bold text-center py-4">التطريز</h3>
          </div>

          <div className="bg-[#fffaf4] rounded-2xl overflow-hidden shadow-md hover:shadow-xl transition">
            <img src="/pottery.png" alt="الفخار" className="w-full h-44 object-cover" />
            <h3 className="text-lg font-bold text-center py-4">الفخار</h3>
          </div>

          <div className="bg-[#fffaf4] rounded-2xl overflow-hidden shadow-md hover:shadow-xl transition">
            <img src="/cook.png" alt="الطبخ" className="w-full h-44 object-cover" />
            <h3 className="text-lg font-bold text-center py-4">الطبخ</h3>
          </div>

          <div className="bg-[#fffaf4] rounded-2xl overflow-hidden shadow-md hover:shadow-xl transition">
            <img src="/candel-1.png" alt="صناعة الشموع" className="w-full h-44 object-cover" />
            <h3 className="text-lg font-bold text-center py-4">صناعة الشموع</h3>
          </div>

        </div>
      </section>

      <section id="about" className="bg-[#f8eee2] py-16 mt-10">

        <div className="max-w-5xl mx-auto px-5 text-center">

          <p className="text-[#a66b55] font-bold mb-3">
            قصتنا وهويتنا
          </p>

          <h2 className="text-3xl font-black mb-6">
            عن لمّة
          </h2>

          <p className="text-lg leading-9 text-[#80534c] max-w-3xl mx-auto">
            لمّة هي منصة تهدف إلى جمع الأشخاص حول تجارب وورشات
            إبداعية وثقافية متنوعة في مختلف مدن فلسطين.
            نؤمن أن كل تجربة جديدة تمنحنا فرصة للتعلم والإبداع
            والتواصل مع الآخرين، وأن أجمل الذكريات تبدأ بلمّة.
          </p>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-12">

            <div className="bg-[#fffaf4] rounded-2xl p-6 shadow-sm">
              <h3 className="text-xl font-bold mb-3">الإبداع</h3>
              <p className="text-[#80534c] leading-7">
                اكتشاف المواهب وتجربة مهارات جديدة.
              </p>
            </div>

            <div className="bg-[#fffaf4] rounded-2xl p-6 shadow-sm">
              <h3 className="text-xl font-bold mb-3">التواصل</h3>
              <p className="text-[#80534c] leading-7">
                جمع الأشخاص في تجارب واهتمامات مشتركة.
              </p>
            </div>

            <div className="bg-[#fffaf4] rounded-2xl p-6 shadow-sm">
              <h3 className="text-xl font-bold mb-3">الهوية</h3>
              <p className="text-[#80534c] leading-7">
                الاحتفاء بالثقافة والحرف الفلسطينية.
              </p>
            </div>

          </div>

        </div>
      </section>

      <Footer />

    </div>
  )
}

export default App

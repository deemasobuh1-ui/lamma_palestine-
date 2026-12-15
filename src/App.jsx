
import { useState } from 'react'
import { BrowserRouter, Routes, Route, Link } from 'react-router-dom'

import Login from './pages/Login'
import Signup from './pages/Signup'
import ForgotPassword from './pages/ForgotPassword'
import Profile from './pages/Profile'

import Header from './components/Header'
import NavBar from './components/NavBar.jsx'
import Footer from './components/Footer.jsx'

import FavoritesPage from './pages/FavoritesPage.jsx'
import BookingPage from './pages/BookingPage.jsx'
import FaqPage from './pages/FaqPage.jsx'

import WorkShopDetails from './pages/WorkShopDetails'
import RegisterPage from './pages/RegisterPage'
import ConfirmationPage from './pages/ConfirmationPage'
import { workshops } from './WorkShops'

function HomePage() {
  return (
    <div dir="rtl" className="min-h-screen bg-[#f5e9d9] text-[#632c35]">

      <header className="bg-[#f8eee2] border-b border-[#ead9c5]">
        <div className="max-w-6xl mx-auto px-5 py-4 flex justify-between items-center">
          <a href="#" className="text-2xl font-black">
            لمّة
            <span className="block text-xs font-semibold text-[#8a5a52]">
              تجارب بتجمعنا
            </span>
          </a>

          <nav className="flex gap-7 font-bold">
            <a href="#">الرئيسية</a>
            <a href="#cities">المدن</a>
            <a href="#workshops">الورشات</a>
            <Link to="/favorites">المفضلة</Link>
            <Link to="/bookings">حجوزاتي</Link>
            <Link to="/faq">الأسئلة الشائعة</Link>
            <a href="#about">عن لمّة</a>
            <a href="#contact">تواصل معنا</a>
          </nav>
        </div>
      </header>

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

      <footer id="contact" className="bg-[#632c35] text-[#fffaf4] py-12 mt-16">
        <div className="max-w-6xl mx-auto px-6 text-center">
          <h2 className="text-3xl font-black mb-4">تواصلوا معنا</h2>

          <p className="text-lg mb-4">
            عندكم استفسار أو اقتراح؟ تواصلوا معنا!
          </p>

          <a
            href="mailto:Lamma.ps@gmail.com"
            className="inline-block bg-[#f5e9d9] text-[#632c35] px-6 py-3 rounded-full font-bold hover:bg-white transition"
          >
            راسلونا عبر البريد الإلكتروني
          </a>

          <p className="mt-3 text-sm text-[#f5d9c5]">
            Lamma.ps@gmail.com
          </p>

          <p className="text-sm text-[#f5d9c5]">
            لمّة | تجارب بتجمعنا
          </p>

          <div className="border-t border-[#ffffff33] mt-8 pt-5 text-sm">
            © 2026 لمّة - جميع الحقوق محفوظة
          </div>
        </div>
      </footer>
    </div>
  )
}

function WorkshopFlow() {
  const [selectedIndex, setSelectedIndex] = useState(0)
  const workShop = workshops[selectedIndex] ?? workshops[0]

  const [page, setPage] = useState('details')
  const [booking, setBooking] = useState(null)

  function handleRegister(formData) {
    setBooking(formData)
    setPage('confirmation')
  }

  return (
    <div dir="rtl">
      <Header />

      {page === 'details' && (
        <WorkShopDetails
          workShop={workShop}
          onRegister={() => setPage('register')}
        />
      )}

      {page === 'register' && (
        <RegisterPage
          workShop={workShop}
          onSubmit={handleRegister}
          onBack={() => setPage('details')}
        />
      )}

      {page === 'confirmation' && (
        <ConfirmationPage
          workShop={workShop}
          booking={booking}
        />
      )}

      <Footer />
    </div>
  )
}

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/login" element={<Login />} />
        <Route path="/signup" element={<Signup />} />
        <Route path="/forgot-password" element={<ForgotPassword />} />

        <Route
          path="/favorites"
          element={
            <>
              <NavBar />
              <main className="min-h-screen px-10 py-10 bg-[#F6F0E7] text-[#49372F]">
                <FavoritesPage />
              </main>
              <Footer year={2026} />
            </>
          }
        />

        <Route
          path="/bookings"
          element={
            <>
              <NavBar />
              <main className="min-h-screen px-10 py-10 bg-[#F6F0E7] text-[#49372F]">
                <BookingPage />
              </main>
              <Footer year={2026} />
            </>
          }
        />

        <Route
          path="/faq"
          element={
            <>
              <NavBar />
              <main className="min-h-screen px-10 py-10 bg-[#F6F0E7] text-[#49372F]">
                <FaqPage />
              </main>
              <Footer year={2026} />
            </>
          }
        />

        <Route
          path="/profile"
          element={
            <>
              <Header />
              <Profile />
            </>
          }
        />

        <Route path="/workshops" element={<WorkshopFlow />} />
      </Routes>
    </BrowserRouter>
  )
}

export default App

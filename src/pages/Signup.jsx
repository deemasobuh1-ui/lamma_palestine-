
import { useState } from 'react'
import { Link } from 'react-router-dom'
import { signupUser } from '../services/mockApi'

function Signup() {
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [message, setMessage] = useState('')

  function handleSignup(e) {
    e.preventDefault()

    if (name === '' || email === '' || password === '') {
      setMessage('يرجى تعبئة جميع الحقول')
    } else {
      const result = signupUser(name, email, password)
      setMessage(result.message)
    }
  }

  return (
    <div dir="rtl" className="min-h-screen bg-[#F6F0E7] flex items-center justify-center p-3 sm:p-5">

      <div className="bg-[#FFFCF7] w-full max-w-md p-5 sm:p-8 rounded-3xl shadow-lg border border-[#D9C6AA]">

        <div className="text-center mb-6 sm:mb-8">
          <h1 className="text-4xl sm:text-5xl font-bold text-[#702D3D] mb-2">
            لمّة
          </h1>
          <p className="text-[#78805B] text-sm">
            تجارب تجمعنا
          </p>
        </div>

        <div className="text-center mb-6 sm:mb-8">
          <h2 className="text-2xl sm:text-3xl font-bold text-[#702D3D] mb-3">
            إنشاء حساب جديد
          </h2>
          <p className="text-[#49372F] text-sm sm:text-base">
            انضمي إلينا واكتشفي تجارب مميزة
          </p>
        </div>

        <form onSubmit={handleSignup}>

          <div className="mb-5">
            <label className="block mb-2 font-medium text-[#49372F] text-sm sm:text-base">
              الاسم الكامل
            </label>
            <input
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="أدخلي اسمك الكامل"
              className="w-full min-w-0 bg-[#F6F0E7] border border-[#D9C6AA] rounded-xl p-3 outline-none focus:ring-2 focus:ring-[#B66B70] text-sm sm:text-base"
            />
          </div>

          <div className="mb-5">
            <label className="block mb-2 font-medium text-[#49372F] text-sm sm:text-base">
              البريد الإلكتروني
            </label>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="أدخلي بريدك الإلكتروني"
              className="w-full min-w-0 bg-[#F6F0E7] border border-[#D9C6AA] rounded-xl p-3 outline-none focus:ring-2 focus:ring-[#B66B70] text-sm sm:text-base"
            />
          </div>

          <div className="mb-6">
            <label className="block mb-2 font-medium text-[#49372F] text-sm sm:text-base">
              كلمة المرور
            </label>
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="أنشئي كلمة مرور"
              className="w-full min-w-0 bg-[#F6F0E7] border border-[#D9C6AA] rounded-xl p-3 outline-none focus:ring-2 focus:ring-[#B66B70] text-sm sm:text-base"
            />
          </div>

          <button
            type="submit"
            className="w-full bg-[#702D3D] text-white p-3 rounded-xl hover:bg-[#49372F] transition text-sm sm:text-base"
          >
            إنشاء حساب
          </button>

        </form>

        {message && (
          <p className="text-center text-[#B66B70] mt-4 text-sm sm:text-base">
            {message}
          </p>
        )}

        <p className="text-center text-[#49372F] mt-6 sm:mt-7 text-sm sm:text-base">
          لديك حساب بالفعل؟
          {' '}
          <Link to="/" className="text-[#702D3D] font-bold hover:underline">
            تسجيل الدخول
          </Link>
        </p>

        <div className="border-t border-[#D9C6AA] mt-7 pt-5 text-center">
          <p className="text-xs sm:text-sm text-[#78805B]">
            كل تجربة حكاية، وكل حكاية بتجمعنا
          </p>
        </div>

      </div>
    </div>
  )
}

export default Signup


import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { loginUser } from '../services/mockApi'
import loginBackground from '../images/login-background.jpeg'

function Login() {
  const navigate = useNavigate()

  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [message, setMessage] = useState('')

  function handleLogin(e) {
    e.preventDefault()

    if (email === '' || password === '') {
      setMessage('يرجى تعبئة جميع الحقول')
    } else {
      const result = loginUser(email, password)

      if (result.success) {
        setMessage('تم تسجيل الدخول بنجاح!')
          navigate('/')
      } else {
        setMessage('البريد الإلكتروني أو كلمة المرور غير صحيحة')
      }
    }
  }

  return (
    <div
      dir="rtl"
      className="min-h-screen w-full bg-cover bg-center bg-no-repeat bg-[#F6F0E7] flex items-center justify-start p-4 sm:p-6 md:p-10"
      style={{ backgroundImage: `url(${loginBackground})` }}
    >

      <div className="w-full max-w-[640px] lg:w-[43%] bg-[#FFF4E5]/95 border border-[#CBA77F] rounded-3xl sm:rounded-[40px] p-5 sm:p-8 md:p-10 shadow-xl">

        <div className="text-center mb-6 sm:mb-8">

          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-[#702D3D] mb-5">
            أهلاً بعودتك
          </h2>

          <div className="flex items-center justify-center gap-3 mb-5">
            <div className="h-px flex-1 bg-[#B99570]"></div>
            <span className="text-[#702D3D] text-xl sm:text-2xl">◆</span>
            <div className="h-px flex-1 bg-[#B99570]"></div>
          </div>

          <p className="text-[#49372F] text-base sm:text-lg md:text-xl">
            سجّلي الدخول واكتشفي تجارب جديدة معنا
          </p>

        </div>

        <form onSubmit={handleLogin}>

          <div className="mb-5">
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="البريد الإلكتروني"
              className="w-full bg-[#F1DCC5] border border-[#CBA77F] rounded-2xl px-4 sm:px-6 py-4 text-base sm:text-lg text-[#49372F] placeholder-[#806B57] outline-none focus:ring-2 focus:ring-[#B66B70]"
            />
          </div>

          <div className="mb-6">
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="كلمة المرور"
              className="w-full bg-[#F1DCC5] border border-[#CBA77F] rounded-2xl px-4 sm:px-6 py-4 text-base sm:text-lg text-[#49372F] placeholder-[#806B57] outline-none focus:ring-2 focus:ring-[#B66B70]"
            />
          </div>

          <div className="text-left mb-7">
            <Link
              to="/forgot-password"
              className="text-[#702D3D] text-base sm:text-lg hover:underline"
            >
              نسيتِ كلمة المرور؟
            </Link>
          </div>

          <button
            type="submit"
            className="w-full bg-[#702D3D] text-white text-lg sm:text-xl py-4 rounded-full hover:bg-[#49372F] transition duration-300"
          >
            تسجيل الدخول
          </button>

        </form>

        {message && (
          <p className="text-center text-[#B66B70] mt-5">
            {message}
          </p>
        )}

        <div className="flex flex-wrap items-center justify-center gap-2 mt-7 sm:mt-9 text-[#49372F] text-base sm:text-lg">
          <span>ليس لديك حساب؟</span>

          <Link
            to="/signup"
            className="text-[#702D3D] font-bold underline underline-offset-4 hover:text-[#B66B70]"
          >
            إنشاء حساب
          </Link>
        </div>

      </div>
    </div>
  )
}

export default Login

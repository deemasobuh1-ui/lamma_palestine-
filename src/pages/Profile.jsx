
import { useState } from 'react'
import { Link, Navigate } from 'react-router-dom'
import { updateUser } from '../services/mockApi'
import useAuth from '../hooks/useAuth'

function Profile() {
  const { user, logout } = useAuth()

  const [name, setName] = useState(user ? user.name : '')
  const [email, setEmail] = useState(user ? user.email : '')
  const [message, setMessage] = useState('')

  function handleSave(e) {
    e.preventDefault()

    if (name === '' || email === '') {
      setMessage('يرجى تعبئة جميع الحقول')
    } else {
      const result = updateUser(user.email, name, email)
      setMessage(result.message)
    }
  }

  if (!user) {
    return <Navigate to="/" replace />
  }

  return (
    <div dir="rtl" className="min-h-screen bg-[#F6F0E7] flex items-center justify-center p-3 sm:p-5">

      <div className="bg-[#FFFCF7] w-full max-w-lg p-5 sm:p-8 rounded-3xl shadow-lg border border-[#D9C6AA]">

        <div className="text-center mb-6 sm:mb-8">
          <h1 className="text-4xl sm:text-5xl font-bold text-[#702D3D] mb-2">
            لمّة
          </h1>
          <p className="text-[#78805B] text-sm">
            تجارب تجمعنا
          </p>
        </div>

        <div className="text-center mb-6 sm:mb-8">

          <div className="w-20 h-20 sm:w-24 sm:h-24 mx-auto rounded-full bg-[#D9C6AA] flex items-center justify-center border-4 border-[#B66B70] mb-4">
            <span className="text-3xl sm:text-4xl text-[#702D3D]">👤</span>
          </div>

          <h2 className="text-xl sm:text-2xl font-bold text-[#702D3D]">
            الملف الشخصي
          </h2>

          <p className="text-[#78805B] mt-2 text-sm sm:text-base">
            أهلاً بكِ في مساحتك الخاصة
          </p>

        </div>

        <form onSubmit={handleSave}>

          <div className="mb-5">
            <label className="block mb-2 font-medium text-[#49372F]">
              الاسم الكامل
            </label>

            <input
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="w-full bg-[#F6F0E7] border border-[#D9C6AA] rounded-xl p-3 outline-none focus:ring-2 focus:ring-[#B66B70]"
            />
          </div>

          <div className="mb-6">
            <label className="block mb-2 font-medium text-[#49372F]">
              البريد الإلكتروني
            </label>

            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full bg-[#F6F0E7] border border-[#D9C6AA] rounded-xl p-3 outline-none focus:ring-2 focus:ring-[#B66B70]"
            />
          </div>

          <button
            type="submit"
            className="w-full bg-[#702D3D] text-white p-3 rounded-xl hover:bg-[#49372F] transition"
          >
            حفظ التغييرات
          </button>

        </form>

        {message && (
          <p className="text-center text-[#B66B70] mt-4 text-sm sm:text-base">
            {message}
          </p>
        )}

        <div className="border-t border-[#D9C6AA] mt-7 pt-6">

          <Link
            to="/"
            onClick={logout}
            className="block text-center text-[#702D3D] border border-[#702D3D] p-3 rounded-xl hover:bg-[#F6F0E7] transition"
          >
            تسجيل الخروج
          </Link>

        </div>

      </div>
    </div>
  )
}

export default Profile

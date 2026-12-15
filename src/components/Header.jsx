
import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import useAuth from '../hooks/useAuth'
import logo from '../assets/logo.png'

function Header() {
  const [showMenu, setShowMenu] = useState(false)
  const { user, logout } = useAuth()
  const navigate = useNavigate()

  function handleLogout() {
    logout()
    setShowMenu(false)
    navigate('/')
  }

  return (
    <header
      dir="rtl"
      className="bg-[#FFFCF7] border-b border-[#D9C6AA] px-6 py-4 flex justify-between items-center"
    >
      <div className="flex items-center gap-3">
        <img src={logo} alt="لمّة - تجارب تجمعنا" className="w-14 h-14 object-contain" />
        <h1 className="text-3xl font-bold text-[#702D3D]">
          لمّة ♡
        </h1>
      </div>

      <nav className="flex items-center gap-5">
        <Link to="/" className="text-[#702D3D]">الرئيسية</Link>
        <a href="#" className="text-[#702D3D]">عنّا</a>
        <a href="#" className="text-[#702D3D]">تواصل معنا</a>
      </nav>

      <div className="relative">
        <button
          onClick={() => setShowMenu(!showMenu)}
          className="flex items-center gap-3 bg-[#702D3D] text-white rounded-full px-3 py-2 hover:bg-[#49372F] transition"
        >
          <span className="w-10 h-10 rounded-full bg-[#F1DCC5] text-[#702D3D] flex items-center justify-center text-xl">
            👤
          </span>
          <span>⌄</span>
        </button>

        {showMenu && (
          <div className="absolute left-0 mt-3 w-80 max-w-[calc(100vw-2rem)] bg-[#702D3D] text-[#FFFCF7] rounded-2xl shadow-xl p-5 z-50">
            <div className="flex items-center gap-4 mb-5">
              <div className="w-16 h-16 rounded-full bg-[#F1DCC5] flex items-center justify-center text-3xl">
                👤
              </div>

              <div className="min-w-0">
                <p className="font-bold text-lg">
                  {user ? user.name : ''}
                </p>
                <p className="text-sm text-[#F1DCC5] break-all">
                  {user ? user.email : ''}
                </p>
              </div>
            </div>

            <hr className="border-[#B66B70] mb-4" />

            <Link
              to="/profile"
              onClick={() => setShowMenu(false)}
              className="flex items-center gap-4 p-3 rounded-xl hover:bg-[#8A4A58] transition"
            >
              <span>👤</span>
              <span>ملفي الشخصي</span>
            </Link>

            <button
              onClick={handleLogout}
              className="w-full flex items-center gap-4 p-3 rounded-xl hover:bg-[#8A4A58] transition text-right"
            >
              <span>↪</span>
              <span>تسجيل الخروج</span>
            </button>
          </div>
        )}
      </div>
    </header>
  )
}

export default Header

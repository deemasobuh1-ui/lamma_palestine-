import { BrowserRouter, Routes, Route } from 'react-router-dom'
import Login from './pages/Login'
import Signup from './pages/Signup'
import ForgotPassword from './pages/ForgotPassword'
import Profile from './pages/Profile'
import Header from './components/Header'

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Login />} />
        <Route path="/signup" element={<Signup />} />
        <Route path="/forgot-password" element={<ForgotPassword />} />

        

        <Route
          path="/profile"
          element={
            <>
              <Header />
              <Profile />
            </>
          }
        />
      </Routes>
    </BrowserRouter>
  )
}

export default App

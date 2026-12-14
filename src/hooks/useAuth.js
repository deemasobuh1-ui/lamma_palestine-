import { useState } from 'react'

function useAuth() {
  const [user, setUser] = useState(() => {
    const savedUser = localStorage.getItem('currentUser')

    return savedUser ? JSON.parse(savedUser) : null
  })

  function logout() {
    localStorage.removeItem('currentUser')
    setUser(null)
  }

  return { user, logout }
}

export default useAuth

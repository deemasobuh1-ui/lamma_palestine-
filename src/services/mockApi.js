function getUsers() {
  const users = localStorage.getItem('users')

  return users ? JSON.parse(users) : []
}

export function signupUser(name, email, password) {
  const users = getUsers()

  const existingUser = users.find((user) => user.email === email)

  if (existingUser) {
    return { success: false, message: 'Email already exists' }
  }

  const newUser = {
    name,
    email,
    password
  }

  users.push(newUser)

  localStorage.setItem('users', JSON.stringify(users))

  return { success: true, message: 'Account created successfully' }
}

export function loginUser(email, password) {
  const users = getUsers()

  const user = users.find(
    (user) => user.email === email && user.password === password
  )

  if (!user) {
    return {
      success: false,
      message: 'Invalid email or password'
    }
  }

  localStorage.setItem('currentUser', JSON.stringify(user))

  return {
    success: true,
    message: 'Login successful',
    user: user
  }
}
export function updateUser(oldEmail, newName, newEmail) {
  const users = getUsers()

  const emailExists = users.find(
    (user) => user.email === newEmail && user.email !== oldEmail
  )

  if (emailExists) {
    return {
      success: false,
      message: 'Email already exists'
    }
  }

  const updatedUsers = users.map((user) => {
    if (user.email === oldEmail) {
      return {
        ...user,
        name: newName,
        email: newEmail
      }
    }

    return user
  })

  localStorage.setItem('users', JSON.stringify(updatedUsers))

  const currentUser = updatedUsers.find(
    (user) => user.email === newEmail
  )

  localStorage.setItem('currentUser', JSON.stringify(currentUser))

  return {
    success: true,
    message: 'Profile updated successfully'
  }
}

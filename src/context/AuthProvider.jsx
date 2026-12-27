import { createContext, useContext, useEffect, useState } from 'react'
import {
  createUserWithEmailAndPassword,
  GoogleAuthProvider,
  onAuthStateChanged,
  sendPasswordResetEmail,
  signInWithEmailAndPassword,
  signInWithPopup,
  signOut,
  updateProfile,
} from 'firebase/auth'
import toast from 'react-hot-toast'
import { auth } from '../firebase/firebase.config'

export const AuthContext = createContext(null)

export function useAuth() {
  return useContext(AuthContext)
}

export default function AuthProvider({ children }) {
  const [user, setUser] = useState(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (currentUser) => {
      setUser(currentUser)
      setLoading(false)
    })
    return unsubscribe
  }, [])

  const createAccount = async (name, email, password, photoURL) => {
    const result = await createUserWithEmailAndPassword(auth, email, password)
    await updateProfile(result.user, { displayName: name, photoURL })
    setUser({ ...result.user })
    toast.success('Account created successfully')
    return result
  }

  const login = (email, password) =>
    signInWithEmailAndPassword(auth, email, password)

  const googleLogin = () => {
    const provider = new GoogleAuthProvider()
    return signInWithPopup(auth, provider)
  }

  const logout = () => signOut(auth)

  const updateUserProfile = async (displayName, photoURL) => {
    if (!auth.currentUser) throw new Error('No authenticated user')
    await updateProfile(auth.currentUser, { displayName, photoURL })
    setUser({ ...auth.currentUser })
  }

  const resetPassword = (email) => sendPasswordResetEmail(auth, email)

  const value = {
    user,
    loading,
    createAccount,
    login,
    googleLogin,
    logout,
    updateUserProfile,
    resetPassword,
  }

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>
}

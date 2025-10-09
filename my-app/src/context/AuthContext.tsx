import React from 'react'

export const AuthContext = React.createContext<any>(null)

export function AuthProvider({ children }: { children: React.ReactNode }){
  const value = { user: null }
  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>
}

import { useState, type ReactNode } from "react";
import { SessionContext } from "./session-context";

type SessionProviderProps = {
  children: ReactNode
}

export const SessionProvider = ({ children } : SessionProviderProps) => {

  const [user, setUser] = useState<User | null>(null)

  const signIn = (user: User) => setUser(user)
  const signOut = () => setUser(null)

  return (
    <SessionContext.Provider value={{
      user,
      signIn,
      signOut,
    }}>
      {children}
    </SessionContext.Provider>
  )
}
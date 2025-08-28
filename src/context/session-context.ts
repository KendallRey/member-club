import { createContext } from "react"

type SessionContextType = {
  user: User | null
  signIn: (user: User) => void
  signOut: () => void
}

export const SessionContext = createContext<SessionContextType>({
  user: null,
  signIn() {},
  signOut() {},
})




type User = {
  id: string
  email: string
  isAdmin?: boolean
}


type RCE<T = HTMLInputElement> = React.ChangeEvent<T>;
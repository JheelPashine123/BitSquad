import { useState, useEffect } from 'react'

export default function useAuth(){
  const [user, setUser] = useState(null)
  useEffect(()=>{
    // placeholder: hydrate user from cookie/localStorage
  }, [])
  return { user, setUser }
}

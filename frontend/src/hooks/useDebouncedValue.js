import { useEffect, useState } from 'react'

// Mengembalikan nilai yang baru berubah setelah pengguna berhenti mengetik selama `delay` ms.
export function useDebouncedValue(value, delay = 300) {
  const [debounced, setDebounced] = useState(value)

  useEffect(() => {
    const timer = setTimeout(() => setDebounced(value), delay)
    return () => clearTimeout(timer)
  }, [value, delay])

  return debounced
}

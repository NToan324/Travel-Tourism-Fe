import { useEffect, useState } from 'react'

const useDebounce = ({ value, number }: { value: string; number: number }) => {
  const [debounce, setDebounce] = useState<string>('')

  useEffect(() => {
    const handler = setTimeout(() => {
      setDebounce(value)
    }, number)
    return () => {
      clearTimeout(handler)
    }
  }, [value, number])

  return debounce
}

export default useDebounce

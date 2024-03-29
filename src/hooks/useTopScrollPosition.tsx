import { useEffect, useState } from 'react'

export const useTopScrollPosition = () => {
  const [topScrollPosition, setTopScrollPosition] = useState(0)

  const handleScroll = () => {
    setTopScrollPosition(window.scrollY)
  }

  useEffect(() => {
    // Attach the scroll event listener
    window.addEventListener('scroll', handleScroll)

    // Clean up the event listener on component unmount
    return () => {
      window.removeEventListener('scroll', handleScroll)
    }
  }, []) // Run only on mount and unmount

  return topScrollPosition
}

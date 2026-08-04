import { useEffect, useState } from 'react'

export default function TypingText({
  text,
  speed = 35,
  startDelay = 0,
  className,
  cursor = true,
}: {
  text: string
  speed?: number
  startDelay?: number
  className?: string
  cursor?: boolean
}) {
  const [shown, setShown] = useState('')
  const [done, setDone] = useState(false)

  useEffect(() => {
    let i = 0
    let interval: ReturnType<typeof setInterval>
    const timeout = setTimeout(() => {
      interval = setInterval(() => {
        i += 1
        setShown(text.slice(0, i))
        if (i >= text.length) {
          clearInterval(interval)
          setDone(true)
        }
      }, speed)
    }, startDelay)

    return () => {
      clearTimeout(timeout)
      clearInterval(interval)
    }
  }, [text, speed, startDelay])

  return (
    <span className={className}>
      {shown}
      {cursor && !done && <span className="text-accent animate-blink">▌</span>}
    </span>
  )
}

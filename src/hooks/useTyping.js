import { useState, useEffect } from 'react'
import { PHRASES } from '../data'

export function useTyping() {
  const [text, setText] = useState('')
  const [pi,   setPi]   = useState(0)
  const [ci,   setCi]   = useState(0)
  const [del,  setDel]  = useState(false)

  useEffect(() => {
    const phrase = PHRASES[pi]
    const delay  = del ? 45 : ci === phrase.length ? 1800 : 75
    const t = setTimeout(() => {
      if (!del) {
        if (ci < phrase.length) { setText(phrase.slice(0, ci + 1)); setCi(c => c + 1) }
        else setDel(true)
      } else {
        if (ci > 0) { setText(phrase.slice(0, ci - 1)); setCi(c => c - 1) }
        else { setDel(false); setPi(i => (i + 1) % PHRASES.length) }
      }
    }, delay)
    return () => clearTimeout(t)
  }, [text, pi, ci, del])

  return text
}

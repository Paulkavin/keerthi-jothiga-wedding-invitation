import { useEffect, useRef, useState } from 'react'
import { motion, useReducedMotion } from 'framer-motion'
import { wedding } from '../../config/wedding'

export default function EnvelopeOpening({ onFinish }: { onFinish: () => void }) {
  const [open, setOpen] = useState(false)
  const rm = useReducedMotion()
  const timer = useRef<number>()
  useEffect(() => () => window.clearTimeout(timer.current), [])
  const openIt = () => {
    if (open) return
    if (rm) return onFinish()
    setOpen(true)
    timer.current = window.setTimeout(onFinish, 2300)
  }
  return (
    <motion.div id="intro" role="dialog" aria-label="Wedding invitation" initial={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.9 }}>
      <div className="inv-line">You are cordially invited</div>
      <div className={`env ${open ? 'open' : ''}`}>
        <div className="back" />
        <div className="card"><small>The Wedding of</small><b>{wedding.groom} &amp; {wedding.bride}</b></div>
        <div className="front" /><div className="flap" />
        <button className="seal" onClick={openIt} aria-label="Open invitation">{wedding.monogram}</button>
      </div>
      <div className="tap">Tap the seal to open</div>
      <button id="skip" onClick={onFinish}>Skip intro</button>
    </motion.div>
  )
}

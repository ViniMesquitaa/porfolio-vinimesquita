import { useEffect, useState, memo } from 'react'
import { motion, AnimatePresence } from 'framer-motion'

interface Props { onComplete: () => void }

const FIRST  = 'MARCOS'
const SECOND = 'VINÍCIUS'
const ease   = [0.22, 1, 0.36, 1] as const

/* ── Keyframes ───────────────────────────────────────────────── */
function useStyles() {
  useEffect(() => {
    const el = document.createElement('style')
    el.id = 'mv-intro-kf'
    el.textContent = `
      @keyframes mv-shake {
        0%,100%{ transform:translate(0,0) skewX(0deg); }
        10%    { transform:translate(-7px,2px) skewX(-1.5deg); }
        22%    { transform:translate(8px,-2px) skewX(1.2deg); }
        36%    { transform:translate(-5px,3px) skewX(-0.8deg); }
        50%    { transform:translate(6px,-1px) skewX(0.5deg); }
        66%    { transform:translate(-3px,2px); }
        80%    { transform:translate(2px,-1px); }
      }
      @keyframes mv-chroma {
        0%   { text-shadow:-10px 0 rgba(255,28,100,.65), 10px 0 rgba(34,211,238,.65); }
        55%  { text-shadow:-3px  0 rgba(255,28,100,.2),  3px 0 rgba(34,211,238,.2); }
        100% { text-shadow:none; }
      }
      @keyframes mv-binary {
        from { transform:translateY(0); }
        to   { transform:translateY(-50%); }
      }
      @keyframes mv-cw  { from{transform:rotate(0deg);}   to{transform:rotate(360deg);}  }
      @keyframes mv-ccw { from{transform:rotate(0deg);}   to{transform:rotate(-360deg);} }
      @keyframes mv-ring-in {
        from { opacity:0; }
        to   { opacity:1; }
      }
      @keyframes mv-blink {
        0%,49%{ opacity:1; } 50%,100%{ opacity:0; }
      }
      @keyframes mv-flicker {
        0%,100%{ opacity:1; }
        6% { opacity:.25; } 8% { opacity:1; }
        16%{ opacity:.5;  } 18%{ opacity:1; }
        26%{ opacity:.8;  } 28%{ opacity:1; }
      }
      @keyframes mv-noise {
        0%,100%{ opacity:0; } 20%{ opacity:.8; }
        40%{ opacity:.15; }   60%{ opacity:.65; } 80%{ opacity:.1; }
      }
      @keyframes mv-iris-open {
        from { clip-path:circle(0% at 50% 50%); }
        to   { clip-path:circle(120% at 50% 50%); }
      }
      .mv-robot { height:160%; right:-8%; bottom:-4%; }
      @media(min-width:768px){ .mv-robot { height:92%; right:-4%; bottom:-2%; } }
    `
    document.head.appendChild(el)
    return () => document.getElementById('mv-intro-kf')?.remove()
  }, [])
}

/* ── Binary column ───────────────────────────────────────────── */
const BIN: Record<string, string> = {
  a: '1\n0\n1\n1\n0\n0\n1\n0\n1\n0\n1\n0\n0\n1\n0\n1\n1\n0\n1\n0\n1\n1\n0\n0\n1\n0\n1\n0\n0\n1',
  b: '0\n1\n0\n0\n1\n1\n0\n1\n0\n1\n0\n1\n1\n0\n1\n0\n0\n1\n1\n0\n0\n1\n1\n0\n1\n1\n0\n1\n0\n0',
  c: '1\n1\n0\n0\n1\n0\n1\n1\n0\n0\n1\n1\n0\n1\n0\n0\n1\n0\n1\n0\n0\n1\n0\n1\n1\n0\n1\n1\n0\n0',
  d: '0\n0\n1\n0\n1\n1\n0\n0\n1\n1\n0\n0\n1\n0\n1\n1\n0\n1\n0\n1\n1\n0\n1\n0\n0\n1\n0\n0\n1\n1',
}

function BinCol({ side, offset, k, speed, delay, op }: {
  side: 'left' | 'right'; offset: string; k: 'a'|'b'|'c'|'d'; speed: number; delay: string; op: number
}) {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: op }}
      transition={{ delay: 0.3, duration: 0.9 }}
      style={{
        position: 'absolute', top: 0, bottom: 0,
        [side]: offset, width: 18,
        overflow: 'hidden', pointerEvents: 'none',
        maskImage: 'linear-gradient(to bottom,transparent,black 18%,black 82%,transparent)',
        WebkitMaskImage: 'linear-gradient(to bottom,transparent,black 18%,black 82%,transparent)',
      }}
    >
      <div style={{
        animation: `mv-binary ${speed}s linear ${delay} infinite`,
        fontFamily: 'monospace', fontSize: '0.42rem',
        lineHeight: 1.75, color: '#22d3ee',
        whiteSpace: 'pre', textAlign: 'center',
      }}>
        {BIN[k] + '\n' + BIN[k]}
      </div>
    </motion.div>
  )
}

/* ── Boot message sequencer ───────────────────────────────────── */
const MSGS = [
  'INITIALIZING UNIT MV-01...',
  'LOADING NEURAL MATRIX...',
  'CALIBRATING VISION CORE...',
  'MEMORY BANKS: STABLE',
  '■ SYSTEMS ONLINE',
]

function BootMsg() {
  const [i, setI] = useState(0)
  useEffect(() => {
    const t = setInterval(() => setI(p => Math.min(p + 1, MSGS.length - 1)), 650)
    return () => clearInterval(t)
  }, [])
  return (
    <AnimatePresence mode="wait">
      <motion.span
        key={i}
        initial={{ opacity: 0, y: 5 }}
        animate={{ opacity: 0.4, y: 0 }}
        exit={{ opacity: 0, y: -5 }}
        transition={{ duration: 0.16 }}
        style={{ fontFamily: 'monospace', fontSize: '0.46rem', letterSpacing: '0.14em', color: '#22d3ee', textTransform: 'uppercase' as const }}
      >
        {MSGS[i]}
      </motion.span>
    </AnimatePresence>
  )
}

/* ── Counter ─────────────────────────────────────────────────── */
function Counter() {
  const [n, setN] = useState(0)
  useEffect(() => {
    const start = performance.now(), dur = 3400
    let raf: number
    const tick = (now: number) => {
      const p = Math.min((now - start) / dur, 1)
      setN(Math.round((1 - Math.pow(1 - p, 3)) * 100))
      if (p < 1) raf = requestAnimationFrame(tick)
    }
    raf = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(raf)
  }, [])
  return (
    <span style={{ fontFamily: 'monospace', fontSize: '0.6rem', letterSpacing: '0.1em', color: '#22d3ee', fontVariantNumeric: 'tabular-nums' }}>
      {String(n).padStart(3, '0')}
    </span>
  )
}

/* ── Corner bracket ──────────────────────────────────────────── */
function Corner({ pos }: { pos: 'tl' | 'tr' | 'bl' | 'br' }) {
  const top = pos[0] === 't', left = pos[1] === 'l'
  return (
    <motion.div
      initial={{ opacity: 0, x: left ? -24 : 24, y: top ? -24 : 24 }}
      animate={{ opacity: 1, x: 0, y: 0 }}
      transition={{ duration: 0.7, delay: 0.55, ease }}
      style={{
        position: 'absolute',
        [top ? 'top' : 'bottom']: '1.8rem',
        [left ? 'left' : 'right']: '1.8rem',
        width: 28, height: 28,
        borderTop:    top  ? '1.5px solid rgba(34,211,238,.55)' : 'none',
        borderBottom: !top ? '1.5px solid rgba(34,211,238,.55)' : 'none',
        borderLeft:   left ? '1.5px solid rgba(34,211,238,.55)' : 'none',
        borderRight:  !left ? '1.5px solid rgba(34,211,238,.55)' : 'none',
      }}
    />
  )
}

/* ── Letter row ──────────────────────────────────────────────── */
const LetterRow = memo(({ word, baseDelay }: { word: string; baseDelay: number }) => (
  <div className="flex justify-center" style={{ gap: '0.02em', overflow: 'hidden' }}>
    {word.split('').map((ch, i) => (
      <motion.span key={i}
        initial={{ y: '115%' }} animate={{ y: '0%' }}
        transition={{ duration: 0.65, delay: baseDelay + i * 0.038, ease }}
        style={{ display: 'inline-block', fontFamily: "'Inter', system-ui, sans-serif", fontWeight: 200, letterSpacing: '-0.03em', lineHeight: 1, color: '#e4eef6' }}
      >{ch}</motion.span>
    ))}
  </div>
))
LetterRow.displayName = 'LetterRow'

/* ── Main overlay ────────────────────────────────────────────── */
export default function IntroOverlay({ onComplete }: Props) {
  useStyles()
  const [exiting, setExiting] = useState(false)

  useEffect(() => {
    const t = setTimeout(() => {
      setExiting(true)
      setTimeout(onComplete, 950)
    }, 3900)
    return () => clearTimeout(t)
  }, [onComplete])

  const dismiss = () => {
    if (exiting) return
    setExiting(true)
    setTimeout(onComplete, 950)
  }

  const nameSize = 'clamp(3.4rem, 10.5vw, 10rem)'

  return (
    <motion.div
      className="fixed inset-0 z-[100] flex items-center justify-center overflow-hidden cursor-pointer select-none"
      style={{
        background: '#050508',
        animation: 'mv-iris-open 0.55s cubic-bezier(0.16,1,0.3,1) 0.05s both',
      }}
      animate={{
        clipPath: exiting ? 'circle(0% at 50% 50%)' : undefined,
        opacity:  exiting ? 0 : 1,
      }}
      transition={{
        clipPath: { duration: 0.75, ease: [0.55, 0, 1, 0.5] },
        opacity:  { duration: 0.28, delay: 0.6 },
      }}
      onClick={dismiss}
    >
      {/* Boot flicker overlay */}
      <div style={{ position: 'absolute', inset: 0, background: 'rgba(180,210,255,0.06)', animation: 'mv-flicker 0.32s step-end 0.06s 1 both', pointerEvents: 'none' }} />

      {/* Noise bars */}
      {[{ top:'13%',h:2,d:'0ms',dur:'70ms' },{ top:'38%',h:4,d:'28ms',dur:'55ms' },{ top:'57%',h:2,d:'14ms',dur:'85ms' },{ top:'74%',h:3,d:'48ms',dur:'65ms' }].map((b,i) => (
        <div key={i} style={{ position:'absolute', top:b.top, left:0, right:0, height:b.h, background:'rgba(228,238,246,0.5)', animation:`mv-noise ${b.dur} step-end ${b.d} 1 both`, pointerEvents:'none' }} />
      ))}

      {/* Robot silhouette */}
      <motion.img
        src="/robot-wave.png"
        draggable={false}
        initial={{ opacity: 0, scale: 0.94, x: 60 }}
        animate={{ opacity: 0.1, scale: 1, x: 0 }}
        transition={{ delay: 0.3, duration: 1.4, ease }}
        className="mv-robot"
        style={{
          position: 'absolute', objectFit: 'contain',
          filter: 'blur(0.5px) saturate(0.3)',
          pointerEvents: 'none', userSelect: 'none',
        }}
      />

      {/* Binary columns */}
      <BinCol side="left"  offset="3.2rem" k="a" speed={7}  delay="0s"     op={0.32} />
      <BinCol side="left"  offset="5.0rem" k="c" speed={11} delay="-3.2s"  op={0.18} />
      <BinCol side="right" offset="3.2rem" k="b" speed={9}  delay="-1.5s"  op={0.32} />
      <BinCol side="right" offset="5.0rem" k="d" speed={13} delay="-5s"    op={0.18} />

      {/* Ambient glow pulse */}
      <motion.div
        animate={{ opacity: [0, 0.09, 0.02, 0.08, 0] }}
        transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut', times: [0,0.2,0.5,0.8,1] }}
        style={{ position:'absolute', inset:0, background:'radial-gradient(ellipse 50% 42% at 50% 50%, rgba(34,211,238,0.25) 0%, transparent 70%)', pointerEvents:'none' }}
      />


      {/* Initial fast scan line */}
      <motion.div
        initial={{ top: '-2px' }}
        animate={{ top: '102%' }}
        transition={{ duration: 1.05, delay: 0.08, ease: 'linear' }}
        style={{ position:'absolute', left:0, right:0, height:'2px', background:'linear-gradient(to right, transparent, rgba(34,211,238,0.75) 30%, rgba(34,211,238,0.75) 70%, transparent)', boxShadow:'0 0 14px 2px rgba(34,211,238,0.4)', pointerEvents:'none' }}
      />

      {/* Slow looping scan line */}
      <motion.div
        animate={{ top: ['-1px', '101%'] }}
        transition={{ duration: 5.5, delay: 1.9, repeat: Infinity, repeatDelay: 3.5, ease: 'linear' }}
        style={{ position:'absolute', left:0, right:0, height:'1px', background:'linear-gradient(to right, transparent, rgba(34,211,238,0.3) 40%, rgba(34,211,238,0.3) 60%, transparent)', pointerEvents:'none' }}
      />

      {/* Vertical side lines */}
      {(['left','right'] as const).map(s => (
        <motion.div key={s}
          initial={{ scaleY: 0, opacity: 0 }}
          animate={{ scaleY: 1, opacity: 1 }}
          transition={{ duration: 1.2, delay: 0.35, ease }}
          style={{ position:'absolute', [s]:'1.8rem', top:'4rem', bottom:'4rem', width:'1px', background:'linear-gradient(to bottom, transparent, rgba(34,211,238,0.2) 18%, rgba(34,211,238,0.2) 82%, transparent)', transformOrigin:'top center', pointerEvents:'none' }}
        />
      ))}

      {/* Horizontal targeting flanks */}
      {(['right','left'] as const).map((origin, idx) => (
        <motion.div key={origin}
          initial={{ scaleX: 0 }}
          animate={{ scaleX: 1 }}
          transition={{ duration: 0.85, delay: 0.4, ease: [0.16,1,0.3,1] }}
          style={{
            position:'absolute',
            [idx === 0 ? 'left' : 'right']: '1.8rem',
            [idx === 0 ? 'right' : 'left']: 'calc(50% + clamp(155px,27vw,440px))',
            top:'50%', height:'1px',
            background: idx === 0
              ? 'linear-gradient(to right, transparent, rgba(34,211,238,0.25))'
              : 'linear-gradient(to left, transparent, rgba(34,211,238,0.25))',
            transformOrigin: origin,
            pointerEvents:'none',
          }}
        />
      ))}

      {/* Progress bar */}
      <div style={{ position:'absolute', bottom:0, left:0, right:0, height:'1px', background:'rgba(34,211,238,0.07)', pointerEvents:'none' }} />
      <motion.div
        initial={{ scaleX: 0 }}
        animate={{ scaleX: 1 }}
        transition={{ duration: 3.9, delay: 0.05, ease: 'linear' }}
        style={{ position:'absolute', bottom:0, left:0, right:0, height:'1px', background:'linear-gradient(to right, rgba(34,211,238,0.9), rgba(34,211,238,0.15))', transformOrigin:'left center', pointerEvents:'none' }}
      />

      {/* Corner brackets */}
      {(['tl','tr','bl','br'] as const).map(p => <Corner key={p} pos={p} />)}

      {/* HUD readouts */}
      <motion.div initial={{opacity:0}} animate={{opacity:0.3}} transition={{delay:0.55,duration:0.4}}
        style={{position:'absolute',top:'1.5rem',left:'3.5rem',fontFamily:'monospace',fontSize:'0.45rem',letterSpacing:'0.2em',color:'#22d3ee',textTransform:'uppercase' as const}}>
        UNIT&nbsp;MV-01
      </motion.div>
      <motion.div initial={{opacity:0}} animate={{opacity:0.3}} transition={{delay:0.55,duration:0.4}}
        style={{position:'absolute',top:'1.5rem',right:'3.5rem',fontFamily:'monospace',fontSize:'0.45rem',letterSpacing:'0.2em',color:'#22d3ee',textTransform:'uppercase' as const}}>
        NEURAL:&nbsp;99%
      </motion.div>
      <motion.div initial={{opacity:0}} animate={{opacity:0.24}} transition={{delay:0.75,duration:0.4}}
        style={{position:'absolute',bottom:'1.5rem',right:'3.5rem',fontFamily:'monospace',fontSize:'0.43rem',letterSpacing:'0.15em',color:'#22d3ee'}}>
        VISION:&nbsp;ACTIVE
      </motion.div>

      {/* Boot messages + blink dot */}
      <motion.div initial={{opacity:0}} animate={{opacity:1}} transition={{delay:0.38,duration:0.4}}
        style={{position:'absolute',bottom:'1.5rem',left:'3.5rem',display:'flex',alignItems:'center',gap:'0.55rem'}}>
        <div style={{width:5,height:5,borderRadius:'50%',background:'#22d3ee',animation:'mv-blink 0.85s step-end infinite'}} />
        <BootMsg />
      </motion.div>

      {/* BOOT counter on left side */}
      <motion.div initial={{opacity:0}} animate={{opacity:0.3}} transition={{delay:0.6,duration:0.4}}
        style={{position:'absolute',top:'50%',left:'1.8rem',transform:'translateY(-50%)',display:'flex',flexDirection:'column',alignItems:'center',gap:'0.4rem'}}>
        <span style={{fontFamily:'monospace',fontSize:'0.4rem',color:'#22d3ee',letterSpacing:'0.1em',writingMode:'vertical-rl' as const,opacity:0.6}}>BOOT</span>
        <Counter />
      </motion.div>

      {/* Name content */}
      <div className="relative flex flex-col items-center" style={{ gap: '0.1em' }}>
        <div style={{ animation: 'mv-shake 0.38s steps(4) 0.43s both, mv-chroma 0.62s ease-out 0.36s both' }}>
          <div style={{ fontSize: nameSize }}><LetterRow word={FIRST}  baseDelay={0.1}  /></div>
          <div style={{ fontSize: nameSize }}><LetterRow word={SECOND} baseDelay={0.32} /></div>
        </div>

        <motion.div
          initial={{ scaleX: 0, opacity: 0 }}
          animate={{ scaleX: 1, opacity: 1 }}
          transition={{ delay: 0.98, duration: 0.75, ease: [0.16, 1, 0.3, 1] }}
          style={{ marginTop:'1.4rem', width:'52px', height:'1px', background:'linear-gradient(to right, transparent, #22d3ee 40%, #22d3ee 60%, transparent)', transformOrigin:'center' }}
        />

        <motion.p
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 0.5, y: 0 }}
          transition={{ delay: 1.16, duration: 0.6 }}
          style={{ marginTop:'0.9rem', fontFamily:"'Inter', system-ui, sans-serif", fontWeight:500, fontSize:'0.58rem', letterSpacing:'0.46em', textTransform:'uppercase' as const, color:'#22d3ee' }}
        >
          Full Stack Developer
        </motion.p>
      </div>

      {/* Tap to skip */}
      <motion.span
        initial={{ opacity: 0 }}
        animate={{ opacity: exiting ? 0 : 0.18 }}
        transition={{ delay: 2.4, duration: 0.5 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 text-[0.53rem] tracking-[0.38em] uppercase pointer-events-none"
        style={{ color: 'rgba(228,238,246,0.22)' }}
      >
        tap to skip
      </motion.span>
    </motion.div>
  )
}

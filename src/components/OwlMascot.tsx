import { useEffect, useId, useMemo, useRef, useState } from 'react'
import { sfx } from '../learn/sfx'
import {
  EYE_PALETTE,
  EYE_ROWS,
  EYE_SIZE,
  HAPPY_ROWS,
  LID_ROWS,
  OWL_EYES,
  OWL_MASCOT_H,
  OWL_MASCOT_PALETTE,
  OWL_MASCOT_ROWS,
  OWL_MASCOT_W,
  pupilRows,
  spritePaths,
} from './owlMascotArt'
import './OwlMascot.css'

const HOOTS = ['Hoo! Ready to study?', 'Whooo’s chasing Band 7?', 'Hoo-hoo! Read, listen, write!', 'Night owls study best.']

/** How far the pupils can move, in owl pixels. The eye is wider than tall. */
const MAX_PUPIL_SHIFT = { x: 2, y: 1 }
/** Where the pupil sits inside the eye when looking straight ahead. */
const PUPIL_REST = 3

const IRIS_MASK = EYE_ROWS.map((row) => row.replace(/[^.o]/g, 'x').replace(/o/g, '.'))

/**
 * The Owlington mascot as pixel art. Its eyes follow the pointer in whole
 * pixel steps, it blinks on its own and hoots when you click it.
 */
export function OwlMascot({ className = '' }: { className?: string }) {
  const irisId = useId()
  const svgRef = useRef<SVGSVGElement>(null)
  const pupilRefs = useRef<(SVGGElement | null)[]>([])
  const [blinking, setBlinking] = useState(false)
  const [hoot, setHoot] = useState<{ text: string; id: number } | null>(null)

  const art = useMemo(
    () => ({
      body: spritePaths(OWL_MASCOT_ROWS, OWL_MASCOT_PALETTE),
      eye: spritePaths(EYE_ROWS, EYE_PALETTE),
      lid: spritePaths(LID_ROWS, EYE_PALETTE),
      happy: spritePaths(HAPPY_ROWS, EYE_PALETTE),
      pupils: [-1, 0, 1].flatMap((sy) =>
        [-1, 0, 1].map((sx) => ({ look: `${sx},${sy}`, paths: spritePaths(pupilRows(sx, sy), EYE_PALETTE) })),
      ),
      iris: spritePaths(IRIS_MASK, { x: '#000' })[0].d,
    }),
    [],
  )

  // Follow the pointer with the eyes, snapping to the pixel grid.
  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    let frame = 0
    const onMove = (e: PointerEvent) => {
      cancelAnimationFrame(frame)
      frame = requestAnimationFrame(() => {
        const svg = svgRef.current
        if (!svg) return
        const box = svg.getBoundingClientRect()
        const scale = box.width / OWL_MASCOT_W
        // One gaze for both eyes, aimed from between them, so they never cross.
        const fx = box.left + ((OWL_EYES[0].x + OWL_EYES[1].x) / 2 + EYE_SIZE / 2) * scale
        const fy = box.top + (OWL_EYES[0].y + EYE_SIZE / 2) * scale
        const angle = Math.atan2(e.clientY - fy, e.clientX - fx)
        const dist = Math.min(1, Math.hypot(e.clientX - fx, e.clientY - fy) / 260)
        const dy = Math.round(Math.sin(angle) * MAX_PUPIL_SHIFT.y * dist)
        // Sideways the pupil either stays centred or goes all the way to the
        // rim: a one-pixel step leaves a thin sliver of iris that reads as a line.
        const sx = Math.cos(angle) * MAX_PUPIL_SHIFT.x * dist
        const dx = Math.abs(sx) < 1 ? 0 : Math.sign(sx) * MAX_PUPIL_SHIFT.x
        const transform = `translate(${PUPIL_REST + dx} ${PUPIL_REST + dy})`
        pupilRefs.current.forEach((pupil) => {
          if (!pupil) return
          pupil.setAttribute('transform', transform)
          const look = `${Math.sign(dx) || 0},${Math.sign(dy) || 0}`
          for (const variant of pupil.children) {
            variant.setAttribute('display', (variant as SVGGElement).dataset.look === look ? 'inline' : 'none')
          }
        })
      })
    }
    window.addEventListener('pointermove', onMove)
    return () => {
      cancelAnimationFrame(frame)
      window.removeEventListener('pointermove', onMove)
    }
  }, [])

  // Blink every few seconds, sometimes twice.
  useEffect(() => {
    let timer = 0
    const schedule = () => {
      timer = window.setTimeout(
        () => {
          setBlinking(true)
          window.setTimeout(() => setBlinking(false), 140)
          if (Math.random() < 0.3) {
            window.setTimeout(() => setBlinking(true), 280)
            window.setTimeout(() => setBlinking(false), 400)
          }
          schedule()
        },
        2200 + Math.random() * 3200,
      )
    }
    schedule()
    return () => window.clearTimeout(timer)
  }, [])

  useEffect(() => {
    if (!hoot) return
    const timer = window.setTimeout(() => setHoot(null), 1800)
    return () => window.clearTimeout(timer)
  }, [hoot])

  const onHoot = () => {
    sfx.owl('forest')
    setHoot((prev) => {
      const next = (HOOTS.indexOf(prev?.text ?? '') + 1) % HOOTS.length
      return { text: HOOTS[next], id: Date.now() }
    })
  }

  return (
    <div className={`owl-mascot ${className}`}>
      {hoot && (
        <p key={hoot.id} className="owl-mascot__bubble" role="status">
          {hoot.text}
        </p>
      )}
      <button type="button" className="owl-mascot__button" onClick={onHoot} aria-label="Click the owl to hear it hoot">
        <svg
          ref={svgRef}
          viewBox={`0 0 ${OWL_MASCOT_W} ${OWL_MASCOT_H}`}
          shapeRendering="crispEdges"
          className={`owl-mascot__svg ${blinking ? 'is-blinking' : ''} ${hoot ? 'is-hooting' : ''}`}
          aria-hidden="true"
        >
          <defs>
            <clipPath id={irisId}>
              <path d={art.iris} />
            </clipPath>
          </defs>

          {art.body.map((p) => (
            <path key={p.fill} fill={p.fill} d={p.d} />
          ))}

          {OWL_EYES.map((eye, i) => (
            <g key={i} transform={`translate(${eye.x} ${eye.y})`}>
              <g className="owl-mascot__eye">
                {art.eye.map((p) => (
                  <path key={p.fill} fill={p.fill} d={p.d} />
                ))}
                <g clipPath={`url(#${CSS.escape(irisId)})`}>
                  <g
                    ref={(el) => {
                      pupilRefs.current[i] = el
                    }}
                    transform={`translate(${PUPIL_REST} ${PUPIL_REST})`}
                  >
                    {art.pupils.map((pupil) => (
                      <g key={pupil.look} data-look={pupil.look} display={pupil.look === '0,0' ? 'inline' : 'none'}>
                        {pupil.paths.map((p) => (
                          <path key={p.fill} fill={p.fill} d={p.d} />
                        ))}
                      </g>
                    ))}
                  </g>
                </g>
              </g>
              <g className="owl-mascot__lid">
                {art.lid.map((p) => (
                  <path key={p.fill} fill={p.fill} d={p.d} />
                ))}
              </g>
              <g className="owl-mascot__happy">
                {art.happy.map((p) => (
                  <path key={p.fill} fill={p.fill} d={p.d} />
                ))}
              </g>
            </g>
          ))}

          {/* open beak while hooting */}
          <path className="owl-mascot__mouth" fill="#7a2f0a" d="M25 27h2v1h-2z" />
        </svg>
      </button>
    </div>
  )
}

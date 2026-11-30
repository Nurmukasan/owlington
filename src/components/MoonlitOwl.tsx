import type { ReactNode } from 'react'
import { BRANCH, MOON_DISC, MOON_HALOS } from './moonlitScene.data'
import { OwlMascot } from './OwlMascot'
import './MoonlitOwl.css'

/**
 * The mascot on its branch in front of a pixel moon. Moon, branch and owl share
 * one pixel size: the box is 112 x 116 scene pixels, and the glow and the
 * branch spill past its edges.
 */
export function MoonlitOwl({ className = '', children }: { className?: string; children?: ReactNode }) {
  return (
    <div className={`moonlit ${className}`}>
      <svg className="moonlit__scene" viewBox="-14 -20 176 138" shapeRendering="crispEdges" aria-hidden="true">
        <g className="moonlit__glow" fill="#ffd98a">
          {MOON_HALOS.map((h) => (
            <path key={h.opacity} d={h.d} opacity={h.opacity} />
          ))}
        </g>
        {MOON_DISC.map((p) => (
          <path key={p.fill} fill={p.fill} d={p.d} />
        ))}
        {BRANCH.map((p) => (
          <path key={p.fill} fill={p.fill} d={p.d} />
        ))}
      </svg>
      <OwlMascot className="moonlit__owl" />
      {children}
    </div>
  )
}

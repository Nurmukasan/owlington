/**
 * One hidden SVG with the pixelate filter the painted scenes use (`filter: url(#owl-px)`):
 * it samples one point per 4×4 cell and spreads it over the cell, so soft gradients and
 * shapes come out as chunky pixel art. Decorative layers only — never text or controls.
 */
export function PixelFilter() {
  return (
    <svg width="0" height="0" aria-hidden="true" focusable="false" style={{ position: 'absolute', width: 0, height: 0, overflow: 'hidden' }}>
      <defs>
        <filter id="owl-px" x="0" y="0" width="1" height="1" colorInterpolationFilters="sRGB">
          <feFlood x="2" y="2" width="1" height="1" floodColor="#000" />
          <feComposite width="4" height="4" />
          <feTile result="grid" />
          <feComposite in="SourceGraphic" in2="grid" operator="in" />
          <feMorphology operator="dilate" radius="2" />
        </filter>
      </defs>
    </svg>
  )
}

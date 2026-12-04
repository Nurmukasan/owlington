import type { CSSProperties } from 'react'
import { Link } from 'react-router-dom'
import { PixelSprite } from '../../components/PixelSprite'
import { TEST_ICON, type Sprite } from '../../scene/sprites'
import { CATALOG } from '../catalog'
import { sfx } from '../sfx'
import type { SectionId } from '../types'
import { useProgress } from '../useProgress'
import './SectionGateway.css'

interface SectionGatewayProps {
  section: SectionId
  /** Section icon for the Practice door. */
  icon: Sprite
  className?: string
}

const plural = (n: number, word: string) => `${n} ${word}${n === 1 ? '' : 's'}`

/**
 * The two doors on every section home: Practice (one question type at a time) and
 * Mock tests (full papers in the real format). A summary of where the student is sits
 * on each door; detailed progress lives in the profile. Themed per section through --gw-* custom properties.
 */
export function SectionGateway({ section, icon, className = '' }: SectionGatewayProps) {
  const progress = useProgress()
  const stats = progress.section(section)
  const { practiceSets } = CATALOG[section]
  const fullSets = practiceSets.filter((p) => p.format === 'full')
  const focusedSets = practiceSets.filter((p) => p.format !== 'full')

  const summary = (sets: typeof practiceSets, empty: string) => {
    const tried = sets.filter((p) => stats.best[p.id])
    if (!tried.length) return empty
    const avg = tried.reduce((s, p) => s + stats.best[p.id].score / stats.best[p.id].total, 0) / tried.length
    return `${tried.length} of ${sets.length} tried · ${Math.round(avg * 100)}% average best`
  }

  const practiceLine = focusedSets.length
    ? summary(focusedSets, 'No tests tried yet — your first score starts the record.')
    : 'New practice sets are on their way.'
  const mockLine = summary(fullSets, 'No mock tests tried yet — your first score starts the record.')

  return (
    <nav className={`gateway ${className}`} aria-label={`${section} practice and mock tests`}>
      <Link
        to={`/student/${section}/practice${focusedSets.length ? '?tab=focused' : ''}`}
        className="gateway__door"
        onClick={() => sfx.click()}
        style={{ '--gw-i': 0 } as CSSProperties}
      >
        <span className="gateway__icon" aria-hidden="true">
          <PixelSprite sprite={icon} scale={3} />
        </span>
        <span className="gateway__head">
          <span className="gateway__kicker">PRACTICE</span>
          <span className="gateway__title">{plural(focusedSets.length, 'test')}</span>
        </span>
        <span className="gateway__body">
          <span className="gateway__tags">
            <span>by question type</span>
          </span>
          <span className="gateway__line">{practiceLine}</span>
        </span>
        <span className="gateway__go" aria-hidden="true">
          →
        </span>
      </Link>

      <Link
        to={`/student/${section}/practice?tab=full`}
        className="gateway__door"
        onClick={() => sfx.click()}
        style={{ '--gw-i': 1 } as CSSProperties}
      >
        <span className="gateway__icon" aria-hidden="true">
          <PixelSprite sprite={TEST_ICON} scale={4} />
        </span>
        <span className="gateway__head">
          <span className="gateway__kicker">MOCK TESTS</span>
          <span className="gateway__title">{plural(fullSets.length, 'full test')}</span>
        </span>
        <span className="gateway__body">
          <span className="gateway__tags">
            <span>real exam format</span>
          </span>
          <span className="gateway__line">{mockLine}</span>
        </span>
        <span className="gateway__go" aria-hidden="true">
          →
        </span>
      </Link>

      <Link to="/student/profile" className="gateway__profile">
        Your scores, streak and full progress live in your profile →
      </Link>
    </nav>
  )
}

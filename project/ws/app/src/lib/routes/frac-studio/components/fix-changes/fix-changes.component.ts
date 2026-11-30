import { Component, EventEmitter, Input, Output } from '@angular/core'
import { FracChange, FracChangeSet } from '../../models/frac-studio.models'

/** One field of a changed row, as shown: its name and the text before and after Fix all ('' where absent). */
interface ChangeLine {
  field: string
  before: string
  after: string
}

/** A changed row ready to show. */
interface ChangeRow {
  change: FracChange
  lines: ChangeLine[]
}

interface ChangeGroup {
  kind: FracChange['kind']
  title: string
  /** Open rows first; accepted or undone rows stay in the group, at the end. */
  rows: ChangeRow[]
  open: number
}

const GROUPS: { kind: FracChange['kind'], title: string }[] = [
  { kind: 'activity', title: 'Activities' },
  { kind: 'competency', title: 'Competencies' },
  { kind: 'ladder', title: 'Level ladders' },
]

const FIELD_NAMES: Record<string, string> = {
  text: 'Activity', comp: 'Mapped to', label: 'Name', description: 'Description', type: 'Type', area: 'Area', kcm: 'KCM',
}

const CHANGE_NAMES: Record<FracChange['change'], string> = { added: 'Added', changed: 'Changed', removed: 'Removed' }

type Level = { label?: string }

/** "L1 Identifies… · L2 …": a ladder in one short line per level. */
function ladderLines(before: unknown, after: unknown): ChangeLine[] {
  const was = (Array.isArray(before) ? before : []) as Level[]
  const now = (Array.isArray(after) ? after : []) as Level[]
  return [0, 1, 2, 3, 4]
    .map(i => ({ field: `L${i + 1}`, before: was[i]?.label ?? '', after: now[i]?.label ?? '' }))
    .filter(l => l.before !== l.after)
}

/** The fields to show for one change: only those that differ (all of them for an added or removed row). */
export function changeLines(c: FracChange): ChangeLine[] {
  const before = c.before ?? {}
  const after = c.after ?? {}
  if (c.kind === 'ladder') {
    return ladderLines(before['levels'], after['levels'])
  }
  const keys = [...new Set([...Object.keys(before), ...Object.keys(after)])].filter(k => k !== 'levels' && FIELD_NAMES[k])
  return keys
    .map(k => ({ field: FIELD_NAMES[k], before: String(before[k] ?? ''), after: String(after[k] ?? '') }))
    .filter(l => c.change !== 'changed' || l.before !== l.after)
    .filter(l => l.before || l.after)
}

/**
 * What the last Fix all changed, row by row (25 Nov 2026): each changed activity, competency and ladder with before
 * and after. Undo puts one row back (the service saves a version first); Accept marks it reviewed; Accept all marks
 * every open row. A decided row stays in its group with an Accepted or Undone badge, moved to the end of the group.
 * The page does the API calls.
 */
@Component({
  selector: 'ws-app-frac-fix-changes',
  templateUrl: './fix-changes.component.html',
  styleUrls: ['./fix-changes.component.scss'],
  standalone: false,
})
export class FixChangesComponent {
  @Input() set changes(value: FracChangeSet | null) {
    this.set = value
    const rows = (value?.items ?? []).map(change => ({ change, lines: changeLines(change) }))
    // Open rows first; accepted or undone rows stay in their group, moved to the end
    const order = (r: ChangeRow) => (r.change.status === 'open' ? 0 : 1)
    this.groups = GROUPS
      .map(g => {
        const all = rows.filter(r => r.change.kind === g.kind)
        return { kind: g.kind, title: g.title, rows: [...all].sort((a, b) => order(a) - order(b)), open: all.filter(r => order(r) === 0).length }
      })
      .filter(g => g.rows.length)
    this.openCount = rows.filter(r => order(r) === 0).length
  }
  /** While a step runs or a request is in flight: buttons off. */
  @Input() disabled = false

  @Output() readonly undo = new EventEmitter<string>()
  /** No ids: accept every open change. */
  @Output() readonly accept = new EventEmitter<string[] | undefined>()

  set: FracChangeSet | null = null
  groups: ChangeGroup[] = []
  openCount = 0
  readonly changeNames = CHANGE_NAMES

  /** "All" keeps reviewed rows (at the end of each group); "To review" hides them. */
  filter: 'all' | 'open' = 'all'
  /** Groups the user folded or unfolded; the others start folded only when fully reviewed. */
  private folded: Partial<Record<FracChange['kind'], boolean>> = {}

  isFolded(g: ChangeGroup): boolean {
    return this.folded[g.kind] ?? g.open === 0
  }

  toggle(g: ChangeGroup): void {
    this.folded = { ...this.folded, [g.kind]: !this.isFolded(g) }
  }

  /** The rows the filter shows. */
  shown(g: ChangeGroup): ChangeRow[] {
    return this.filter === 'open' ? g.rows.filter(r => r.change.status === 'open') : g.rows
  }

  /** Accepts the group's open rows. */
  acceptGroup(g: ChangeGroup): void {
    this.accept.emit(g.rows.filter(r => r.change.status === 'open').map(r => r.change.id))
  }

  get total(): number {
    return this.set?.items.length ?? 0
  }

  trackById(_: number, row: ChangeRow): string {
    return row.change.id
  }
}

import { FracSeverity, FracSize, FracTriage, ResearchField } from '../models/frac-studio.models'

/** Absolute routes under the home layout. */
export const FRAC_STUDIO_ROUTES = {
  reviewer: '/app/home/frac-studio/reviewer',
  creator: '/app/home/frac-studio/creator',
  creatorDetail: (id: string) => `/app/home/frac-studio/creator/${id}`,
  myFracs: '/app/home/frac-studio/my-fracs',
}

/** After activity edits are saved, how long to wait for more edits before mapping the activities automatically. */
export const FRAC_STUDIO_AUTO_MAP_MS = 4000

/** How often a running job is polled. */
export const FRAC_STUDIO_POLL_MS = 2000

/** Rough AI cost of rewriting one competency's ladder (measured ≈ $0.011 on Claude Sonnet), for "Fix all" estimates. */
export const FRAC_STUDIO_LADDER_FIX_USD = 0.011
/** Rough AI cost of the one call that fixes content findings (activities, competencies), for the "Fix all" estimate. */
export const FRAC_STUDIO_FIX_CONTENT_USD = 0.04
/** Rough AI cost of the expert check a fix re-runs at its end (stored answers make a re-check cheaper than the first). */
export const FRAC_STUDIO_RECHECK_USD = 0.08
/** Rough AI cost of re-running a step from the footer, for its label (measured on Claude Sonnet, 9–13 Nov 2026). */
export const FRAC_STUDIO_RERUN_COST: Record<'research' | 'roles' | 'derive' | 'map', string> = {
  research: '$0.05–0.20',
  roles: '$0.30',
  derive: '$0.11',
  map: '$0.02',
}
/** With more roles than this, Roles & activities opens with only the first role expanded. */
export const FRAC_STUDIO_ROLES_COLLAPSE_FROM = 3
/** Longest feedback the service accepts on a step (validations/frac.schema.ts stepSchema). */
export const FRAC_STUDIO_FEEDBACK_MAX_CHARS = 5000

/**
 * Postings become the FRAC's Yes/No columns: as many as the brief and documents name, or none (review, 13 Nov 2026).
 * A safety limit only, the same as the service's MAX_POSTINGS.
 */
export const FRAC_STUDIO_MAX_POSTINGS = 20

/** Research text fields (spec 4.1), one item per line, in the order the editor shows them. */
export const FRAC_STUDIO_RESEARCH_LISTS: readonly { key: 'authorised' | 'notAuthorised' | 'stateContext' | 'assumptions', label: string, hint: string }[] = [
  { key: 'authorised', label: 'Authorised to do', hint: 'What the position may do, one item per line' },
  { key: 'notAuthorised', label: 'Not authorised (refer)', hint: 'What they must refer onward, one item per line' },
  { key: 'stateContext', label: 'State context', hint: 'Programmes, local position names, endemic diseases, languages, portals' },
  { key: 'assumptions', label: 'Assumptions & to verify', hint: 'Start a line with "VERIFY:" for facts to check' },
]

/** How the Research tab names each part when it says where research found it. */
export const FRAC_STUDIO_RESEARCH_FIELD_LABELS: Record<ResearchField, string> = {
  cadreFull: 'full position name',
  summary: 'job summary',
  postings: 'postings',
  authorised: 'authorised work',
  notAuthorised: 'work to refer',
  stateContext: 'state context',
  sources: 'sources',
}

/** Quiet time after the last edit before it is saved (spec 8: the prototype used 1.4 s). */
export const FRAC_STUDIO_AUTOSAVE_MS = 1400

export const FRAC_STUDIO_COMPETENCY_TYPES: readonly string[] = ['Domain', 'Functional', 'Behavioural']

/** Posting cell values (spec 4.1); blank means not yet decided. */
export const FRAC_STUDIO_POSTING_VALUES: readonly { value: string, label: string }[] = [
  { value: '', label: '' },
  { value: 'Yes', label: 'Yes' },
  { value: 'No', label: 'No' },
]

/** Activity source tiers (spec 3, rule 8). */
export const FRAC_STUDIO_SOURCE_TIERS: readonly string[] = [
  '', 'JD', 'Programme guideline', 'Facility standard', 'Inferred – verify',
]

export const FRAC_STUDIO_LEVEL_NAMES: readonly string[] = [
  'L1 Foundational', 'L2 Assisted', 'L3 Independent', 'L4 Complex', 'L5 Expert/Mentor',
]

export const FRAC_STUDIO_NATIONAL_BASELINE = 'India (national baseline)'

/** Most job descriptions or orders on one FRAC (the service's DOC_MAX_BRIEF_FILES). */
export const FRAC_STUDIO_MAX_BRIEF_DOCUMENTS = 3

/** Quiet time after typing the position before it is matched against existing positions. */
export const FRAC_STUDIO_MATCH_DEBOUNCE_MS = 500

/** Brief sizes (spec 5.1). The brief no longer offers a choice (the agent decides); kept to label older FRACs. */
export const FRAC_STUDIO_SIZES: readonly { value: FracSize, label: string, detail: string }[] = [
  { value: 'compact', label: 'Compact', detail: '6–8 roles · 4–6 activities each · 16–22 competencies' },
  { value: 'standard', label: 'Standard', detail: '10–14 roles · 5–8 activities each · 28–40 competencies' },
  { value: 'full', label: 'Full', detail: '15–19 roles · 6–9 activities each · 45–60 competencies' },
]

export const FRAC_STUDIO_STATES: readonly string[] = [
  FRAC_STUDIO_NATIONAL_BASELINE,
  'Andhra Pradesh', 'Arunachal Pradesh', 'Assam', 'Bihar', 'Chhattisgarh', 'Goa', 'Gujarat', 'Haryana',
  'Himachal Pradesh', 'Jharkhand', 'Karnataka', 'Kerala', 'Madhya Pradesh', 'Maharashtra', 'Manipur',
  'Meghalaya', 'Mizoram', 'Nagaland', 'Odisha', 'Punjab', 'Rajasthan', 'Sikkim', 'Tamil Nadu', 'Telangana',
  'Tripura', 'Uttar Pradesh', 'Uttarakhand', 'West Bengal',
  'Andaman and Nicobar Islands', 'Chandigarh', 'Dadra and Nagar Haveli and Daman and Diu', 'Delhi',
  'Jammu and Kashmir', 'Ladakh', 'Lakshadweep', 'Puducherry',
]

/** Reviewer context: a review need not be tied to a state (spec 6.2). */
export const FRAC_STUDIO_REVIEW_STATES: readonly string[] = ['Not state-specific', ...FRAC_STUDIO_STATES]

export const FRAC_STUDIO_TRIAGE_LABELS: Record<FracTriage, string> = {
  use: 'Use with minor edits',
  revise: 'Revise',
  rebuild: 'Rebuild from the job',
}

export const FRAC_STUDIO_SEVERITY_LABELS: Record<FracSeverity, string> = {
  B: 'BLOCKER',
  M: 'MAJOR',
  m: 'MINOR',
}

/** Creator steps (spec 5). Steps 2–5 need the AI layer on the service. */
export const FRAC_STUDIO_STEPS: readonly { title: string, needsAi: boolean }[] = [
  { title: 'Brief', needsAi: false },
  { title: 'Job research', needsAi: true },
  { title: 'Roles & activities', needsAi: true },
  { title: 'Competencies', needsAi: true },
  { title: 'Level ladders', needsAi: true },
  { title: 'Expert check & download', needsAi: false },
]

export const FRAC_STUDIO_ACCEPT_XLSX = '.xlsx,application/vnd.openxmlformats-officedocument.spreadsheetml.sheet'

/**
 * What the AI-at-work panel says per job kind: a title, who is working, and what that step does.
 * The live line under it comes from the service; these lines describe the work, they do not track it.
 */
export const FRAC_STUDIO_JOB_COPY: Record<string, { title: string, agents: string, does: readonly string[] }> = {
  research: {
    title: 'Researching the job',
    agents: 'Agent',
    does: ['Reading your documents first, when you attached any', 'Researching only what they leave out', 'Naming the postings', 'Separating authorised from refer-onward work', 'Noting what changes for this state'],
  },
  roles: {
    title: 'Building roles & activities',
    agents: 'Agent',
    does: ['Drafting roles that cover the whole job', 'Writing observable activities, a few roles at a time', 'Marking each posting Yes or No', 'Tagging each activity with its source'],
  },
  competencies: {
    title: 'Deriving competencies',
    agents: 'Agent',
    does: ['Grouping activities into competencies', 'Typing each as Domain, Functional or Behavioural', 'Mapping every activity to one competency and level', 'Checking every competency is used'],
  },
  ladders: {
    title: 'Writing level ladders',
    agents: 'Agent',
    does: ['Writing L1–L5 with measurable verbs', 'Adding 2–4 assessable indicators per level', 'Checking clinical facts against national guidelines', 'Saving each batch as it finishes'],
  },
  'link-sources': {
    title: 'Linking activities to their sources',
    agents: 'Agent',
    does: ['Matching each activity to the research source or document it comes from', 'Filling empty source tiers from the linked source',
      'Leaving inferred activities unlinked; wording, mapping and any tier already set stay'],
  },
  check: {
    title: 'Running the expert check',
    agents: "Rule-based checks, then the agent's checklist",
    does: ["Counting Bloom's verbs, structure, ladders and coverage", 'Checking scope and outdated terms against the rule tables', 'Asking the agent the fixed scope, accuracy and state questions', 'Keeping only AI flags that quote the file'],
  },
  review: {
    title: 'Reviewing the FRAC',
    agents: "Rule-based checks, then the agent's checklist",
    does: ['Reading the workbook sheets and mappings', 'Checking scope and outdated terms against the rule tables', 'Asking the agent the fixed scope, accuracy and state questions', 'Keeping only AI flags that quote the file'],
  },
}

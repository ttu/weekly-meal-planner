/**
 * The two palettes, under one set of semantic names.
 *
 * The light one is the canvas, unchanged. The dark one is derived from it
 * rather than invented: warm near-black grounds in place of warm paper, so a
 * board opened at 10pm is the same object seen in a different light, not a
 * different product.
 *
 * Three decisions are worth stating, because the design system asked for them
 * by name:
 *
 * - **Amber is the one that nearly failed.** `backlog` carries meaning —
 *   wanted but unplanned — and the canvas's #E8B04B on a dark ground reads as
 *   a highlighter. It is lifted to a paler, less saturated gold, which keeps
 *   the hue and the ~8:1 contrast against the dark paper.
 * - **Terracotta is lifted too.** The action colour has to stay readable as
 *   text on dark paper, which #C05A38 is not; #D97757 is the same hue with
 *   the lightness a dark ground needs.
 * - **Elevation inverts.** On paper a raised card is whiter than its ground;
 *   in the dark it is lighter than its ground. Shadows go nearly black, since
 *   a shadow on a dark surface is read from its edge, not its weight.
 *
 * The light palette was the canvas, taken unchanged, and it had never been
 * measured. Seven of its colours failed the WCAG AA contrast the design system
 * commits to (docs/07-design-system.md) and `contrast.test.ts` now holds every
 * one of them to it. Amber was the one the design system predicted would fail,
 * and at 1.75:1 on paper it failed worst: it is the sole carrier of
 * "wanted but unplanned", so it is darkened to an ochre that keeps the hue and
 * clears the 3:1 a meaningful graphic needs.
 *
 * One honest casualty: `textSupport` and `textGhost` used to be two visibly
 * different tiers. AA leaves about a tenth of a contrast step between them on
 * this paper, so they now read nearly alike, and the hierarchy they used to
 * carry has to come from size and weight instead.
 */
export type Colours = {
  readonly surface: string
  readonly surfaceSunken: string
  readonly surfaceRaised: string
  readonly surfaceInset: string
  readonly surfacePane: string
  readonly textPrimary: string
  readonly textMuted: string
  readonly textSupport: string
  readonly textGhost: string
  readonly rule: string
  readonly cardBorder: string
  readonly cardDivider: string
  readonly dashed: string
  readonly dashedInset: string
  readonly action: string
  readonly actionPressed: string
  readonly affirm: string
  readonly backlog: string
  /** Text on top of `action` and `affirm`. White on paper; near-black in the
   *  dark, where both colours are lifted and carry dark text better. */
  readonly onAction: string
  /** The same, at the weight of a supporting line. */
  readonly onActionMuted: string
  /** On a Member's avatar. Member colours are fixed hues in both schemes, so
   *  this does not move. */
  readonly onAvatar: string
  /** Something done with: a ticked Buy Line, a day that already has a Meal. */
  readonly textDone: string
  /** Behind a sheet. */
  readonly scrim: string
  /** A drop target under a dragged card. */
  readonly dropTint: string
  /** Today's column on the wide board, and its edge when it has just changed. */
  readonly todayTint: string
  readonly todayEdge: string
}

export type Shadows = {
  readonly card: string
  readonly subtle: string
  readonly lifted: string
  readonly shelf: string
}

export const lightColours: Colours = {
  surface: '#F7F2E9',
  surfaceSunken: '#EDE6D9',
  surfaceRaised: '#FFFFFF',
  surfaceInset: '#EFE8DA',
  surfacePane: '#FBF8F1',
  textPrimary: '#24211C',
  textMuted: '#6B6459',
  textSupport: '#756C5E',
  textGhost: '#776E60',
  rule: '#DBD2C1',
  cardBorder: '#E2D9C9',
  cardDivider: '#EFE8DA',
  dashed: '#968970',
  dashedInset: '#8E8170',
  action: '#B04E2E',
  actionPressed: '#9C4529',
  affirm: '#5F7355',
  backlog: '#B07D1A',
  onAction: '#FFFFFF',
  onActionMuted: 'rgba(255, 255, 255, 0.75)',
  onAvatar: '#FFFFFF',
  textDone: '#8F8674',
  scrim: 'rgba(36, 33, 28, 0.36)',
  dropTint: 'rgba(192, 90, 56, 0.06)',
  todayTint: 'rgba(95, 115, 85, 0.05)',
  todayEdge: 'rgba(95, 115, 85, 0.35)',
}

export const darkColours: Colours = {
  surface: '#191714',
  surfaceSunken: '#131110',
  surfaceRaised: '#262320',
  surfaceInset: '#201E1A',
  surfacePane: '#1E1C19',
  textPrimary: '#F2EDE3',
  textMuted: '#B6AD9D',
  textSupport: '#938A7B',
  textGhost: '#948B7B',
  rule: '#39352F',
  cardBorder: '#333029',
  cardDivider: '#2B2823',
  dashed: '#767060',
  dashedInset: '#7E7768',
  action: '#D97757',
  actionPressed: '#E89272',
  affirm: '#8FA885',
  backlog: '#F0C572',
  onAction: '#1A1613',
  onActionMuted: 'rgba(26, 22, 19, 0.7)',
  onAvatar: '#FFFFFF',
  textDone: '#787160',
  scrim: 'rgba(0, 0, 0, 0.6)',
  dropTint: 'rgba(217, 119, 87, 0.14)',
  todayTint: 'rgba(143, 168, 133, 0.08)',
  todayEdge: 'rgba(143, 168, 133, 0.4)',
}

export const lightShadows: Shadows = {
  card: '0 2px 6px rgba(36, 33, 28, 0.06)',
  subtle: '0 1px 3px rgba(36, 33, 28, 0.06)',
  lifted: '0 6px 16px rgba(36, 33, 28, 0.14)',
  shelf: '0 -6px 20px rgba(36, 33, 28, 0.06)',
}

export const darkShadows: Shadows = {
  card: '0 2px 6px rgba(0, 0, 0, 0.45)',
  subtle: '0 1px 3px rgba(0, 0, 0, 0.4)',
  lifted: '0 6px 16px rgba(0, 0, 0, 0.6)',
  shelf: '0 -6px 20px rgba(0, 0, 0, 0.45)',
}

export type Scheme = 'light' | 'dark'

/**
 * The colour palette a Member picked for this device (design/palette-handoff.md).
 * Never synced: two Members of one Household can see the same board in
 * different colours. Roles never move between palettes — `action` is the only
 * action colour, `affirm` marks today, `backlog` is amber and only the Backlog.
 *
 * Savi is the light and dark palettes above, unchanged. The other three are
 * the handoff's hexes with every colour that failed `contrast.test.ts` darkened
 * (light) or lifted (dark) along its own lightness until it passed: in all
 * three that was the Backlog amber, the empty-Slot dash and the ticked line,
 * which the handoff drew at about 2:1. Their dark schemes keep the shared warm
 * grounds and change only the action and today colours.
 */
export type PaletteId = 'savi' | 'puolukka' | 'kuusi' | 'vuono'

export const PALETTES: readonly PaletteId[] = ['savi', 'puolukka', 'kuusi', 'vuono']

export const DEFAULT_PALETTE: PaletteId = 'savi'

const LIGHT: Readonly<Record<PaletteId, Colours>> = {
  savi: lightColours,
  puolukka: {
    ...lightColours,
    surface: '#F9F3F1',
    surfaceSunken: '#EFE6E4',
    surfaceRaised: '#FFFFFF',
    surfaceInset: '#F1E6E3',
    surfacePane: '#FCF8F7',
    textPrimary: '#2A1E1F',
    textMuted: '#6F5D5A',
    textSupport: '#614F4D',
    textGhost: '#7A6460',
    rule: '#DDCAC5',
    cardBorder: '#E6D7D3',
    cardDivider: '#F1E6E3',
    dashed: '#AE8378',
    dashedInset: '#A77B6F',
    action: '#A8324A',
    actionPressed: '#84263A',
    affirm: '#3F6B60',
    backlog: '#BB8219',
    textDone: '#A7908A',
    scrim: 'rgba(42, 30, 31, 0.36)',
    dropTint: 'rgba(168, 50, 74, 0.06)',
    todayTint: 'rgba(63, 107, 96, 0.05)',
    todayEdge: 'rgba(63, 107, 96, 0.35)',
  },
  kuusi: {
    ...lightColours,
    surface: '#F3F5EF',
    surfaceSunken: '#E6E9E2',
    surfaceRaised: '#FFFFFF',
    surfaceInset: '#E8ECE3',
    surfacePane: '#F8FAF5',
    textPrimary: '#1D231C',
    textMuted: '#5D6658',
    textSupport: '#515A4D',
    textGhost: '#66705F',
    rule: '#CFD7C9',
    cardBorder: '#DAE0D4',
    cardDivider: '#E8ECE3',
    dashed: '#7F936F',
    dashedInset: '#7A8C6A',
    action: '#2F6B4F',
    actionPressed: '#22513B',
    affirm: '#3D6487',
    backlog: '#B8841F',
    textDone: '#8D9886',
    scrim: 'rgba(29, 35, 28, 0.36)',
    dropTint: 'rgba(47, 107, 79, 0.06)',
    todayTint: 'rgba(61, 100, 135, 0.05)',
    todayEdge: 'rgba(61, 100, 135, 0.35)',
  },
  vuono: {
    ...lightColours,
    surface: '#F2F4F7',
    surfaceSunken: '#E4E8ED',
    surfaceRaised: '#FFFFFF',
    surfaceInset: '#E6EBF0',
    surfacePane: '#F8F9FB',
    textPrimary: '#1B212B',
    textMuted: '#5A6471',
    textSupport: '#4E5865',
    textGhost: '#626D7A',
    rule: '#CCD5DF',
    cardBorder: '#D8DFE7',
    cardDivider: '#E6EBF0',
    dashed: '#7A8FA8',
    dashedInset: '#7388A0',
    action: '#2C5E8C',
    actionPressed: '#1F466B',
    affirm: '#4A7651',
    backlog: '#B7831C',
    textDone: '#8A96A3',
    scrim: 'rgba(27, 33, 43, 0.36)',
    dropTint: 'rgba(44, 94, 140, 0.06)',
    todayTint: 'rgba(74, 118, 81, 0.05)',
    todayEdge: 'rgba(74, 118, 81, 0.35)',
  },
}

const DARK: Readonly<Record<PaletteId, Colours>> = {
  savi: darkColours,
  puolukka: {
    ...darkColours,
    action: '#D2697E',
    actionPressed: '#DA8496',
    affirm: '#589585',
    dropTint: 'rgba(210, 105, 126, 0.14)',
    todayTint: 'rgba(88, 149, 133, 0.08)',
    todayEdge: 'rgba(88, 149, 133, 0.4)',
  },
  kuusi: {
    ...darkColours,
    action: '#449B72',
    actionPressed: '#50B284',
    affirm: '#618EB7',
    dropTint: 'rgba(68, 155, 114, 0.14)',
    todayTint: 'rgba(97, 142, 183, 0.08)',
    todayEdge: 'rgba(97, 142, 183, 0.4)',
  },
  vuono: {
    ...darkColours,
    action: '#518FC8',
    actionPressed: '#6CA0D1',
    affirm: '#5F9768',
    dropTint: 'rgba(81, 143, 200, 0.14)',
    todayTint: 'rgba(95, 151, 104, 0.08)',
    todayEdge: 'rgba(95, 151, 104, 0.4)',
  },
}

export const coloursFor = (scheme: Scheme, palette: PaletteId = DEFAULT_PALETTE): Colours =>
  (scheme === 'dark' ? DARK : LIGHT)[palette]

export const shadowsFor = (scheme: Scheme): Shadows =>
  scheme === 'dark' ? darkShadows : lightShadows

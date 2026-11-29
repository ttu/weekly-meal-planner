import {
  createContext,
  use,
  useCallback,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from 'react'
import { useColorScheme } from 'react-native'
import { tokens } from './tokens'
import {
  DEFAULT_PALETTE,
  coloursFor,
  shadowsFor,
  type Colours,
  type PaletteId,
  type Scheme,
  type Shadows,
} from './palette'
import { DEFAULT_SCHEME_CHOICE, resolveScheme, type SchemeChoice } from './scheme'
import {
  devicePaletteStore,
  deviceSchemeStore,
  type ChoiceStore,
  type PaletteStore,
  type SchemeStore,
} from './scheme-store'

/**
 * A theme is the token set with one scheme's colours in it. Everything that is
 * not a colour — type, space, radius, the readable width — is the same in both
 * and comes straight from `tokens`.
 */
export type Theme = Omit<typeof tokens, 'color' | 'shadow'> & {
  readonly color: Colours
  readonly shadow: Shadows
}

export const themeFor = (scheme: Scheme, palette: PaletteId = DEFAULT_PALETTE): Theme => ({
  ...tokens,
  color: coloursFor(scheme, palette),
  shadow: shadowsFor(scheme),
})

/** One per palette and scheme, so `T[palette][scheme]` is a lookup. */
export type Themed<T> = Readonly<Record<PaletteId, Readonly<Record<Scheme, T>>>>

export const themed = <T,>(make: (theme: Theme) => T): Themed<T> => {
  const both = (palette: PaletteId): Record<Scheme, T> => ({
    light: make(themeFor('light', palette)),
    dark: make(themeFor('dark', palette)),
  })
  return {
    savi: both('savi'),
    puolukka: both('puolukka'),
    kuusi: both('kuusi'),
    vuono: both('vuono'),
  }
}

const THEMES = themed((theme) => theme)

type SchemeValue = {
  readonly pinned?: Scheme | undefined
  readonly choice: SchemeChoice
  readonly setChoice: (choice: SchemeChoice) => void
  readonly palette: PaletteId
  readonly setPalette: (palette: PaletteId) => void
}

/** A choice that starts at its default and becomes what the device remembers. */
const useRemembered = <T,>(store: ChoiceStore<T>, initial: T): [T, (next: T) => void] => {
  const [value, setValue] = useState<T>(initial)
  useEffect(() => {
    let current = true
    void store.read().then((stored) => {
      if (current && stored !== undefined) setValue(stored)
    })
    return () => {
      current = false
    }
  }, [store])
  const remember = useCallback(
    (next: T) => {
      setValue(next)
      void store.write(next)
    },
    [store],
  )
  return [value, remember]
}

const SchemeContext = createContext<SchemeValue | undefined>(undefined)

/**
 * Holds the appearance choice — light unless Settings says otherwise — and
 * remembers it between openings.
 *
 * `scheme` pins one above everything, which is how Storybook shows a story in
 * both and how a component test stays independent of the machine running it.
 */
export const ThemeProvider = ({
  scheme,
  store = deviceSchemeStore,
  paletteStore = devicePaletteStore,
  children,
}: {
  readonly scheme?: Scheme | undefined
  readonly store?: SchemeStore
  readonly paletteStore?: PaletteStore
  readonly children: ReactNode
}): React.JSX.Element => {
  const [choice, setChoice] = useRemembered(store, DEFAULT_SCHEME_CHOICE)
  const [palette, setPalette] = useRemembered(paletteStore, DEFAULT_PALETTE)

  const value = useMemo<SchemeValue>(
    () => ({
      ...(scheme === undefined ? {} : { pinned: scheme }),
      choice,
      setChoice,
      palette,
      setPalette,
    }),
    [scheme, choice, setChoice, palette, setPalette],
  )

  return <SchemeContext.Provider value={value}>{children}</SchemeContext.Provider>
}

/** The choice and the way to change it. Settings is the only caller. */
export const useSchemeChoice = (): {
  readonly choice: SchemeChoice
  readonly setChoice: (choice: SchemeChoice) => void
} => {
  const value = use(SchemeContext)
  return {
    choice: value?.choice ?? DEFAULT_SCHEME_CHOICE,
    setChoice: value?.setChoice ?? (() => undefined),
  }
}

/** This device's colour palette and the way to change it. Settings is the only caller. */
export const usePaletteChoice = (): {
  readonly palette: PaletteId
  readonly setPalette: (palette: PaletteId) => void
} => {
  const value = use(SchemeContext)
  return {
    palette: value?.palette ?? DEFAULT_PALETTE,
    setPalette: value?.setPalette ?? (() => undefined),
  }
}

const usePalette = (): PaletteId => use(SchemeContext)?.palette ?? DEFAULT_PALETTE

export const useScheme = (): Scheme => {
  const value = use(SchemeContext)
  const device = useColorScheme()
  return resolveScheme({
    ...(value?.pinned === undefined ? {} : { pinned: value.pinned }),
    choice: value?.choice ?? DEFAULT_SCHEME_CHOICE,
    device: device === 'dark' ? 'dark' : 'light',
  })
}

export const useTheme = (): Theme => THEMES[usePalette()][useScheme()]

/**
 * One sheet per palette and scheme, all built once at module load.
 *
 * StyleSheet.create captures its values, so a themed stylesheet cannot be a
 * single object. Building them up front keeps styles out of the render path —
 * the alternative, a useMemo per component, re-creates every sheet on every
 * theme change and costs more than it saves.
 */
export const useThemed = <T,>(sheets: Themed<T>): T => sheets[usePalette()][useScheme()]

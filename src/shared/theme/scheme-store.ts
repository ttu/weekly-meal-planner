import AsyncStorage from '@react-native-async-storage/async-storage'
import { PALETTES, type PaletteId } from './palette'
import type { SchemeChoice } from './scheme'

/**
 * Where an appearance choice is remembered, on this device only. A port, so a
 * test can answer without touching the device — storage is a system boundary.
 */
export type ChoiceStore<T> = {
  readonly read: () => Promise<T | undefined>
  readonly write: (choice: T) => Promise<void>
}

export type SchemeStore = ChoiceStore<SchemeChoice>
export type PaletteStore = ChoiceStore<PaletteId>

/** A choice that cannot be read is not an error: the app opens in its
 *  defaults, which is what it does for everyone who has never chosen. */
const deviceStore = <T extends string>(
  key: string,
  isChoice: (value: string | null) => value is T,
): ChoiceStore<T> => ({
  read: async () => {
    try {
      const stored = await AsyncStorage.getItem(key)
      return isChoice(stored) ? stored : undefined
    } catch {
      return undefined
    }
  },
  write: async (choice) => {
    try {
      await AsyncStorage.setItem(key, choice)
    } catch {
      // Nothing to do: the choice holds for this session and is asked again.
    }
  },
})

export const deviceSchemeStore: SchemeStore = deviceStore(
  'meal-planner.scheme',
  (value): value is SchemeChoice => value === 'light' || value === 'dark' || value === 'system',
)

export const devicePaletteStore: PaletteStore = deviceStore(
  'meal-planner.palette',
  (value): value is PaletteId => PALETTES.some((palette) => palette === value),
)

import { fireEvent, render, waitFor } from '@testing-library/react-native'
import { initI18n, setLocale } from '@/shared/i18n'
import { ThemeProvider } from '@/shared/theme/theme'
import type { PaletteId } from '@/shared/theme/palette'
import { PalettePicker } from './PalettePicker'

beforeAll(async () => {
  initI18n('fi')
  await setLocale('fi')
})

const show = (stored?: PaletteId) => {
  const write = jest.fn<Promise<void>, [PaletteId]>().mockResolvedValue(undefined)
  const paletteStore = { read: () => Promise.resolve(stored), write }
  return {
    write,
    view: render(
      <ThemeProvider paletteStore={paletteStore}>
        <PalettePicker />
      </ThemeProvider>,
    ),
  }
}

describe('PalettePicker', () => {
  it('offers all four palettes, Savi chosen until someone picks', async () => {
    const view = await show().view
    for (const name of ['Savi', 'Puolukka', 'Kuusi', 'Vuono']) {
      expect(view.getByRole('radio', { name: new RegExp(name) })).toBeTruthy()
    }
    expect(view.getByTestId('palette-savi')).toBeChecked()
    expect(view.getByText('Vain tällä laitteella')).toBeTruthy()
  })

  it('applies a palette on tap and remembers it on this device', async () => {
    const { view: rendered, write } = show()
    const view = await rendered
    await fireEvent.press(view.getByTestId('palette-kuusi'))
    expect(write).toHaveBeenCalledWith('kuusi')
    expect(view.getByTestId('palette-kuusi')).toBeChecked()
    expect(view.getByTestId('palette-savi')).not.toBeChecked()
  })

  it('opens on the palette this device chose before', async () => {
    const view = await show('vuono').view
    await waitFor(() => {
      expect(view.getByTestId('palette-vuono')).toBeChecked()
    })
  })
})

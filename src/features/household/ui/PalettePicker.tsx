import { Pressable, StyleSheet, Text, View } from 'react-native'
import { useTranslation } from '@/shared/i18n'
import { PALETTES } from '@/shared/theme/palette'
import { themed, usePaletteChoice, useScheme, useThemed } from '@/shared/theme/theme'
import { RadioGroup } from '@/shared/ui/RadioGroup'
import { rovingTabIndex } from '@/shared/ui/radioKeys'

const sheets = themed((tokens) =>
  StyleSheet.create({
    card: {
      backgroundColor: tokens.color.surfaceRaised,
      borderWidth: 1,
      borderColor: tokens.color.cardBorder,
      borderRadius: tokens.radius.card,
      overflow: 'hidden',
    },
    head: {
      paddingHorizontal: 18,
      paddingTop: 14,
      paddingBottom: 10,
      gap: 2,
      borderBottomWidth: 1,
      borderBottomColor: tokens.color.cardDivider,
    },
    title: { ...tokens.type.mealName, color: tokens.color.textPrimary },
    subtitle: { ...tokens.type.support, color: tokens.color.textMuted },
    /** The whole row is the tap target, not the radio drawn at its end. */
    row: {
      flexDirection: 'row',
      alignItems: 'center',
      gap: 14,
      paddingHorizontal: 18,
      paddingVertical: 12,
      minHeight: 64,
      borderBottomWidth: 1,
      borderBottomColor: tokens.color.cardDivider,
    },
    text: { flex: 1, gap: 2, minWidth: 0 },
    radio: {
      width: 24,
      height: 24,
      borderRadius: 12,
      borderWidth: 2,
      borderColor: tokens.color.dashed,
      alignItems: 'center',
      justifyContent: 'center',
    },
    radioOn: { borderColor: tokens.color.action },
    radioDot: { width: 12, height: 12, borderRadius: 6, backgroundColor: tokens.color.action },
    preview: {
      backgroundColor: tokens.color.surfacePane,
      paddingHorizontal: 18,
      paddingTop: 12,
      paddingBottom: 14,
      gap: tokens.space.sm,
    },
    previewLabel: {
      ...tokens.type.label,
      color: tokens.color.textMuted,
      textTransform: 'uppercase',
    },
    previewRow: { flexDirection: 'row', alignItems: 'center', gap: tokens.space.sm },
    meal: {
      flex: 1,
      backgroundColor: tokens.color.surfaceRaised,
      borderWidth: 1,
      borderColor: tokens.color.cardBorder,
      borderRadius: 12,
      paddingHorizontal: 12,
      paddingVertical: 10,
      boxShadow: tokens.shadow.card,
    },
    mealName: { ...tokens.type.mealNameSmall, color: tokens.color.textPrimary },
    today: {
      ...tokens.type.label,
      fontWeight: '700',
      textTransform: 'uppercase',
      color: tokens.color.onAction,
      backgroundColor: tokens.color.affirm,
      borderRadius: 9,
      paddingHorizontal: 9,
      paddingVertical: 4,
      overflow: 'hidden',
    },
    count: {
      ...tokens.type.label,
      fontWeight: '700',
      color: tokens.color.textPrimary,
      backgroundColor: tokens.color.backlog,
      borderRadius: 9,
      paddingHorizontal: 8,
      paddingVertical: 3,
      overflow: 'hidden',
    },
    /** Each swatch is drawn in its own palette, whichever one is applied. */
    swatch: {
      width: 44,
      height: 44,
      borderRadius: 12,
      borderWidth: 1,
      borderColor: tokens.color.cardBorder,
      backgroundColor: tokens.color.surface,
    },
    swatchAction: {
      position: 'absolute',
      left: 7,
      top: 7,
      width: 18,
      height: 18,
      borderRadius: 9,
      backgroundColor: tokens.color.action,
    },
    swatchToday: {
      position: 'absolute',
      right: 7,
      top: 13,
      width: 11,
      height: 11,
      borderRadius: 6,
      backgroundColor: tokens.color.affirm,
    },
    swatchBacklog: {
      position: 'absolute',
      left: 15,
      bottom: 6,
      width: 11,
      height: 11,
      borderRadius: 6,
      backgroundColor: tokens.color.backlog,
    },
  }),
)

/**
 * This device's colour palette. Applies on tap — there is no Save — and is
 * never written to the board: another Member keeps the palette they picked.
 */
export const PalettePicker = (): React.JSX.Element => {
  const styles = useThemed(sheets)
  const scheme = useScheme()
  const { t } = useTranslation()
  const { palette, setPalette } = usePaletteChoice()

  return (
    <View style={styles.card}>
      <View style={styles.head}>
        <Text style={styles.title}>{t('settings.palette')}</Text>
        <Text style={styles.subtitle}>{t('settings.paletteHint')}</Text>
      </View>
      <RadioGroup label={t('settings.palette')}>
        {PALETTES.map((option, index) => {
          const own = sheets[option][scheme]
          const chosen = palette === option
          const name = t(`settings.palette_${option}`)
          const description = t(`settings.paletteDescription_${option}`)
          return (
            <Pressable
              key={option}
              style={styles.row}
              onPress={() => {
                setPalette(option)
              }}
              accessibilityRole="radio"
              aria-checked={chosen}
              tabIndex={rovingTabIndex(index, PALETTES.indexOf(palette))}
              accessibilityLabel={`${name}, ${description}`}
              testID={`palette-${option}`}
            >
              <View style={own.swatch} aria-hidden>
                <View style={own.swatchAction} />
                <View style={own.swatchToday} />
                <View style={own.swatchBacklog} />
              </View>
              <View style={styles.text}>
                <Text style={styles.title}>{name}</Text>
                <Text style={styles.subtitle}>{description}</Text>
              </View>
              <View style={[styles.radio, chosen && styles.radioOn]} aria-hidden>
                {chosen && <View style={styles.radioDot} />}
              </View>
            </Pressable>
          )
        })}
      </RadioGroup>
      <View style={styles.preview} aria-hidden>
        <Text style={styles.previewLabel}>{t('settings.palettePreview')}</Text>
        <View style={styles.previewRow}>
          <View style={styles.meal}>
            <Text style={styles.mealName}>{t('settings.palettePreviewMeal')}</Text>
          </View>
          <Text style={styles.today}>{t('board.today')}</Text>
          <Text style={styles.count}>3</Text>
        </View>
      </View>
    </View>
  )
}

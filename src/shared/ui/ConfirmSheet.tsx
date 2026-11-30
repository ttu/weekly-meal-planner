import { Modal, Platform, Pressable, StyleSheet, Text, View } from 'react-native'
import { themed, useThemed } from '@/shared/theme/theme'

const sheets = themed((tokens) =>
  StyleSheet.create({
    backdrop: { flex: 1, justifyContent: 'flex-end', backgroundColor: tokens.color.scrim },
    sheet: {
      backgroundColor: tokens.color.surface,
      borderTopLeftRadius: 16,
      borderTopRightRadius: 16,
      padding: tokens.space.lg,
      gap: tokens.space.md,
    },
    message: { ...tokens.type.mealName, color: tokens.color.textPrimary },
    detail: { ...tokens.type.body, color: tokens.color.textMuted },
    button: { minHeight: 54, borderRadius: 8, alignItems: 'center', justifyContent: 'center' },
    confirm: { backgroundColor: tokens.color.action },
    confirmText: { ...tokens.type.mealName, color: tokens.color.onAction },
    cancel: { borderWidth: 1, borderColor: tokens.color.rule },
    cancelText: { ...tokens.type.mealName, color: tokens.color.textPrimary },
  }),
)

type Props = {
  readonly visible: boolean
  readonly message: string
  readonly detail?: string | undefined
  readonly confirmLabel: string
  readonly cancelLabel: string
  readonly onConfirm: () => void
  readonly onCancel: () => void
}

/**
 * Used where an action destroys something the Member cannot see from where they
 * tapped — unplanning takes its Leftovers with it, and those may be days away
 * on the board.
 */
export const ConfirmSheet = ({
  visible,
  message,
  detail,
  confirmLabel,
  cancelLabel,
  onConfirm,
  onCancel,
}: Props): React.JSX.Element => {
  const styles = useThemed(sheets)

  return (
    <Modal visible={visible} transparent animationType="fade" onRequestClose={onCancel}>
      <View style={styles.backdrop}>
        <View
          style={styles.sheet}
          testID="confirm-sheet"
          // On web the Modal is a bare container: name it as the dialog a screen reader announces.
          {...(Platform.OS === 'web' && {
            role: 'dialog',
            'aria-modal': true,
            'aria-label': message,
          })}
        >
          <Text style={styles.message}>{message}</Text>
          {detail !== undefined && (
            <Text style={styles.detail} testID="confirm-detail">
              {detail}
            </Text>
          )}
          <Pressable
            style={[styles.button, styles.confirm]}
            onPress={onConfirm}
            accessibilityRole="button"
            accessibilityLabel={confirmLabel}
            testID="confirm-yes"
          >
            <Text style={styles.confirmText}>{confirmLabel}</Text>
          </Pressable>
          <Pressable
            style={[styles.button, styles.cancel]}
            onPress={onCancel}
            accessibilityRole="button"
            accessibilityLabel={cancelLabel}
            testID="confirm-no"
          >
            <Text style={styles.cancelText}>{cancelLabel}</Text>
          </Pressable>
        </View>
      </View>
    </Modal>
  )
}

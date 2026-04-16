import { Pressable, StyleSheet, Text } from 'react-native'

interface Props {
  label: string
  onPress: () => void
  variant?: 'primary' | 'danger' | 'neutral'
}

export default function FAB({ label, onPress, variant = 'primary' }: Props) {
  return (
    <Pressable
      onPress={onPress}
      style={[styles.base, variant === 'primary' && styles.primary, variant === 'danger' && styles.danger, variant === 'neutral' && styles.neutral]}
    >
      <Text style={styles.text}>{label}</Text>
    </Pressable>
  )
}

const styles = StyleSheet.create({
  base: {
    minWidth: 64,
    paddingVertical: 10,
    paddingHorizontal: 14,
    borderRadius: 10,
    alignItems: 'center',
  },
  primary: {
    backgroundColor: '#22c55e',
  },
  danger: {
    backgroundColor: '#ef4444',
  },
  neutral: {
    backgroundColor: '#334155',
  },
  text: {
    color: '#ffffff',
    fontWeight: '700',
    fontSize: 16,
  },
})

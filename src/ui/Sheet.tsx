import { Modal, Pressable, StyleSheet, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { useTheme } from '@/theme';

import { AppText } from './AppText';
import { IconButton } from './IconButton';

interface SheetProps {
  visible: boolean;
  onClose: () => void;
  title?: string;
  children: React.ReactNode;
}

/** Bottom sheet (used for add-ons, filters, pickers). */
export function Sheet({ visible, onClose, title, children }: SheetProps) {
  const theme = useTheme();
  const insets = useSafeAreaInsets();
  return (
    <Modal visible={visible} transparent animationType="slide" onRequestClose={onClose}>
      <Pressable
        accessibilityRole="button"
        accessibilityLabel="Close"
        style={[styles.backdrop, { backgroundColor: theme.colors.overlay }]}
        onPress={onClose}
      />
      <View
        style={[
          styles.sheet,
          { backgroundColor: theme.colors.background, paddingBottom: Math.max(insets.bottom, 16) },
        ]}
      >
        <View style={[styles.handle, { backgroundColor: theme.colors.border }]} />
        {title ? (
          <View style={styles.header}>
            <AppText variant="heading" style={styles.title}>
              {title}
            </AppText>
            <IconButton icon="close" label="Close" onPress={onClose} />
          </View>
        ) : null}
        {children}
      </View>
    </Modal>
  );
}

const styles = StyleSheet.create({
  backdrop: { flex: 1 },
  sheet: {
    maxHeight: '88%',
    borderTopLeftRadius: 22,
    borderTopRightRadius: 22,
    paddingTop: 8,
  },
  handle: { alignSelf: 'center', width: 42, height: 4, borderRadius: 2, marginBottom: 6 },
  header: { flexDirection: 'row', alignItems: 'center', paddingLeft: 16, paddingRight: 8 },
  title: { flex: 1 },
});

import { router } from 'expo-router';
import { StyleSheet, View } from 'react-native';

import { useTheme } from '@/theme';

import { AppText } from './AppText';
import { IconButton } from './IconButton';

interface AppHeaderProps {
  title?: string;
  subtitle?: string;
  back?: boolean;
  onBack?: () => void;
  right?: React.ReactNode;
  closeIcon?: boolean;
}

/** Stack screen header: back arrow, title (+ subtitle), optional actions on the right. */
export function AppHeader({
  title,
  subtitle,
  back = true,
  onBack,
  right,
  closeIcon,
}: AppHeaderProps) {
  const theme = useTheme();
  const goBack = () => {
    if (onBack) onBack();
    else if (router.canGoBack()) router.back();
    else router.replace('/');
  };
  return (
    <View
      style={[
        styles.bar,
        { borderColor: theme.colors.divider, backgroundColor: theme.colors.background },
      ]}
    >
      {back ? (
        <IconButton icon={closeIcon ? 'close' : 'arrow-back'} label="Back" onPress={goBack} />
      ) : (
        <View style={styles.spacer} />
      )}
      <View style={styles.titles}>
        {title ? (
          <AppText variant="subheading" numberOfLines={1} accessibilityRole="header">
            {title}
          </AppText>
        ) : null}
        {subtitle ? (
          <AppText variant="caption" color="textSecondary" numberOfLines={1}>
            {subtitle}
          </AppText>
        ) : null}
      </View>
      <View style={styles.right}>{right}</View>
    </View>
  );
}

const styles = StyleSheet.create({
  bar: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 8,
    minHeight: 54,
    borderBottomWidth: StyleSheet.hairlineWidth,
  },
  titles: { flex: 1, paddingHorizontal: 4 },
  right: { flexDirection: 'row', alignItems: 'center' },
  spacer: { width: 8 },
});

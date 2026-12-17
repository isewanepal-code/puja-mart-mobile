import { View } from 'react-native';

import { useTheme } from '@/theme';

export function Divider({ inset = 0, spacing = 0 }: { inset?: number; spacing?: number }) {
  const theme = useTheme();
  return (
    <View
      style={{
        height: 1,
        backgroundColor: theme.colors.divider,
        marginLeft: inset,
        marginVertical: spacing,
      }}
    />
  );
}

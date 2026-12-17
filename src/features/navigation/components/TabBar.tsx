import type { BottomTabBarProps } from 'expo-router/js-tabs';
import { Pressable, StyleSheet, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { useTheme } from '@/theme';
import { AppText, Icon, type IconName } from '@/ui';

const ICONS: Record<string, { on: IconName; off: IconName }> = {
  index: { on: 'home', off: 'home-outline' },
  pujas: { on: 'flame', off: 'flame-outline' },
  kits: { on: 'gift', off: 'gift-outline' },
  shop: { on: 'basket', off: 'basket-outline' },
  account: { on: 'person', off: 'person-outline' },
};

/** The design's five-tab bar: maroon active tab with a small marker above it. */
export function TabBar({ state, descriptors, emitter, navigateToTab }: BottomTabBarProps) {
  const theme = useTheme();
  const insets = useSafeAreaInsets();
  const c = theme.colors;
  return (
    <View
      accessibilityRole="tablist"
      style={[
        styles.bar,
        {
          backgroundColor: c.surface,
          borderColor: c.border,
          paddingBottom: Math.max(insets.bottom, 8),
        },
      ]}
    >
      {state.routes.map((route, index) => {
        const focused = state.index === index;
        const label = descriptors[route.key]?.options.title ?? route.name;
        const icons = ICONS[route.name] ?? { on: 'ellipse', off: 'ellipse-outline' };
        const onPress = () => {
          const event = emitter.emit({
            type: 'tabPress',
            target: route.key,
            canPreventDefault: true,
          });
          if (!focused && !event.defaultPrevented) navigateToTab(route.key);
        };
        return (
          <Pressable
            key={route.key}
            accessibilityRole="tab"
            accessibilityState={{ selected: focused }}
            accessibilityLabel={label}
            onPress={onPress}
            style={styles.tab}
          >
            <View
              style={[styles.marker, { backgroundColor: focused ? c.primaryText : 'transparent' }]}
            />
            <Icon
              name={focused ? icons.on : icons.off}
              size={23}
              color={focused ? 'primaryText' : 'textMuted'}
            />
            <AppText variant="tiny" color={focused ? 'primaryText' : 'textMuted'} numberOfLines={1}>
              {label}
            </AppText>
          </Pressable>
        );
      })}
    </View>
  );
}

const styles = StyleSheet.create({
  bar: { flexDirection: 'row', borderTopWidth: 1 },
  tab: { flex: 1, alignItems: 'center', gap: 2, paddingTop: 0 },
  marker: { width: 26, height: 3, borderRadius: 2, marginBottom: 6 },
});

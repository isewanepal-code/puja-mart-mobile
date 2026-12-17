import { Image, type ImageStyle } from 'expo-image';
import { StyleSheet, View, type StyleProp } from 'react-native';

import { useTheme } from '@/theme';

import { Icon, type IconName } from './Icon';

interface RemoteImageProps {
  uri: string | null | undefined;
  style?: StyleProp<ImageStyle>;
  alt?: string;
  fallbackIcon?: IconName;
  tintIndex?: number;
  contentFit?: 'cover' | 'contain';
}

/** Cached image with a themed placeholder when the API has no picture. */
export function RemoteImage({
  uri,
  style,
  alt,
  fallbackIcon = 'flower-outline',
  tintIndex = 0,
  contentFit = 'cover',
}: RemoteImageProps) {
  const theme = useTheme();
  const tint =
    theme.colors.tints[tintIndex % theme.colors.tints.length] ?? theme.colors.surfaceMuted;
  if (!uri) {
    return (
      <View style={[styles.fallback, { backgroundColor: tint }, style as object]}>
        <Icon name={fallbackIcon} size={28} color="primaryText" />
      </View>
    );
  }
  return (
    <Image
      source={{ uri }}
      style={[{ backgroundColor: tint }, style]}
      contentFit={contentFit}
      transition={150}
      accessibilityLabel={alt}
      cachePolicy="memory-disk"
    />
  );
}

const styles = StyleSheet.create({
  fallback: { alignItems: 'center', justifyContent: 'center' },
});

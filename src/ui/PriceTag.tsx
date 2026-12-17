import { StyleSheet, View } from 'react-native';

import { useTranslation } from '@/lib/i18n';
import { toAmount } from '@/lib/format/number';

import { AppText } from './AppText';

interface PriceTagProps {
  price: string | null | undefined;
  /** Original price; shown struck through when higher than `price`. */
  listPrice?: string | null;
  size?: 'sm' | 'md' | 'lg';
  prefix?: string;
}

export function PriceTag({ price, listPrice, size = 'md', prefix }: PriceTagProps) {
  const { money } = useTranslation();
  const showList = listPrice && toAmount(listPrice) > toAmount(price);
  return (
    <View style={styles.row}>
      {prefix ? (
        <AppText variant="caption" color="textSecondary">
          {prefix}
        </AppText>
      ) : null}
      <AppText
        variant={size === 'lg' ? 'title' : size === 'md' ? 'bodyStrong' : 'label'}
        color="primaryText"
      >
        {money(price)}
      </AppText>
      {showList ? (
        <AppText variant="caption" color="textMuted" style={styles.strike}>
          {money(listPrice)}
        </AppText>
      ) : null}
    </View>
  );
}

const styles = StyleSheet.create({
  row: { flexDirection: 'row', alignItems: 'baseline', gap: 6, flexWrap: 'wrap' },
  strike: { textDecorationLine: 'line-through' },
});

import { useTranslation } from '@/lib/i18n';
import { EmptyState, Screen } from '@/ui';

import { navStrings } from '../strings';

/** Temporary tab content until the feature's screens land. */
export function ComingSoon({ title }: { title: string }) {
  const { t } = useTranslation();
  return (
    <Screen scroll={false}>
      <EmptyState icon="construct-outline" title={title} message={t(navStrings.comingSoon)} />
    </Screen>
  );
}

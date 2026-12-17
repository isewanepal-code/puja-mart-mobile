import { ComingSoon, navStrings } from '@/features/navigation';
import { useTranslation } from '@/lib/i18n';

export default function Route() {
  const { t } = useTranslation();
  return <ComingSoon title={t(navStrings.account)} />;
}

import { Redirect } from 'expo-router';
import { Tabs } from 'expo-router/js-tabs';

import { useIsOnboarded } from '@/features/onboarding';
import { useTranslation } from '@/lib/i18n';

import { navStrings } from '../strings';
import { TabBar } from './TabBar';

export function TabsLayout() {
  const { t } = useTranslation();
  const onboarded = useIsOnboarded();
  if (!onboarded) return <Redirect href="/onboarding" />;
  return (
    <Tabs screenOptions={{ headerShown: false }} tabBar={(props) => <TabBar {...props} />}>
      <Tabs.Screen name="index" options={{ title: t(navStrings.home) }} />
      <Tabs.Screen name="pujas" options={{ title: t(navStrings.pujas) }} />
      <Tabs.Screen name="kits" options={{ title: t(navStrings.kits) }} />
      <Tabs.Screen name="shop" options={{ title: t(navStrings.shop) }} />
      <Tabs.Screen name="account" options={{ title: t(navStrings.account) }} />
    </Tabs>
  );
}

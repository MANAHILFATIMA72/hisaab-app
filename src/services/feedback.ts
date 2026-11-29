import Constants from 'expo-constants';
import { Linking } from 'react-native';

import { PLAY_PACKAGE, SUPPORT_EMAIL } from '@/constants/app';

// Opens email when a support address is set, otherwise the Play Store page
// (closed-testing testers see "Send private feedback" there).
export async function openFeedback() {
  const version = Constants.expoConfig?.version ?? '';
  if (SUPPORT_EMAIL) {
    await Linking.openURL(
      `mailto:${SUPPORT_EMAIL}?subject=${encodeURIComponent(`Hisaab feedback (v${version})`)}`,
    );
    return;
  }
  try {
    await Linking.openURL(`market://details?id=${PLAY_PACKAGE}`);
  } catch {
    await Linking.openURL(`https://play.google.com/store/apps/details?id=${PLAY_PACKAGE}`);
  }
}

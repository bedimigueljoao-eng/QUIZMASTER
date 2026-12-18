/**
 * Google AdMob Centralized Service (Capacitor 6.2.0)
 * QUIZMASTER - Phase 2.2
 */

import { AdMob, BannerAdPosition, BannerAdPluginEvents } from '@capacitor-community/admob';
import { Capacitor } from '@capacitor/core';

// Official Google AdMob Test IDs
const TEST_BANNER_ID = 'ca-app-pub-3940256099942544/6300978111';
const TEST_INTERSTITIAL_ID = 'ca-app-pub-3940256099942544/1033173712';
const TEST_REWARDED_ID = 'ca-app-pub-3940256099942544/5224354917';

class AdMobService {
  private isInitialized = false;
  private lastInterstitialTime = 0;
  private MIN_INTERSTITIAL_INTERVAL_MS = 3 * 60 * 1000; // 3 minutes frequency cap

  public async initialize(): Promise<void> {
    if (this.isInitialized) return;
    try {
      if (Capacitor.isNativePlatform()) {
        await AdMob.initialize({
          initializeForTesting: true,
        });
      }
      this.isInitialized = true;
    } catch (e) {
      console.warn('AdMob initialization warning:', e);
    }
  }

  /**
   * Show Banner Ad on dashboard/secondary screens (Never during quiz)
   */
  public async showBanner(): Promise<void> {
    if (!Capacitor.isNativePlatform()) return;
    try {
      await AdMob.showBanner({
        adId: TEST_BANNER_ID,
        position: BannerAdPosition.BOTTOM_CENTER,
        margin: 0,
        isTesting: true,
      });
    } catch (e) {
      console.warn('Show banner error:', e);
    }
  }

  /**
   * Hide Banner Ad
   */
  public async hideBanner(): Promise<void> {
    if (!Capacitor.isNativePlatform()) return;
    try {
      await AdMob.hideBanner();
    } catch (e) {
      console.warn('Hide banner error:', e);
    }
  }

  /**
   * Show Interstitial Ad between matches with frequency capping
   */
  public async showInterstitial(): Promise<boolean> {
    const now = Date.now();
    if (now - this.lastInterstitialTime < this.MIN_INTERSTITIAL_INTERVAL_MS) {
      return false; // Frequency cap not met
    }

    if (!Capacitor.isNativePlatform()) {
      this.lastInterstitialTime = now;
      return true; // Mock success in web
    }

    try {
      await AdMob.prepareInterstitial({
        adId: TEST_INTERSTITIAL_ID,
        isTesting: true,
      });
      await AdMob.showInterstitial();
      this.lastInterstitialTime = now;
      return true;
    } catch (e) {
      console.warn('Interstitial ad error:', e);
      return false;
    }
  }

  /**
   * Show Rewarded Ad for voluntary virtual reward (+50 XP)
   */
  public async showRewardedAd(): Promise<boolean> {
    if (!Capacitor.isNativePlatform()) {
      return true; // Mock success in web
    }

    try {
      await AdMob.prepareRewardVideoAd({
        adId: TEST_REWARDED_ID,
        isTesting: true,
      });
      const reward = await AdMob.showRewardVideoAd();
      return reward !== undefined;
    } catch (e) {
      console.warn('Rewarded ad error:', e);
      return false;
    }
  }
}

export const adMobService = new AdMobService();

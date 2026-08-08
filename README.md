# Marble Universe: Volume II

A standalone Expo SDK 54 cosmic tap-to-drop prototype with an indigo/slate visual identity.

## MVP controls
- Tap any unobstructed part of the playfield to drop a marble.
- Dragging, multi-touch, and pinching never drop a marble.
- Pinch or use the `+ / −` rail to zoom.
- Open **Vault** to unlock and equip local prototype skins.
- Every fifth drop earns one local prototype token, capped at 9,999.

## Data and monetization status
Token balance, drops, purchases, and equipped skin persist through AsyncStorage and are clearly **prototype/offline-only**. This is not a secure wallet or production commerce implementation. No Supabase or other production backend is connected.

AdMob native configuration is retained for local/store build testing and defaults to Google's sample application IDs. There is no enabled ad-reward gameplay path in this MVP. Future rewards require a newly provisioned server-authoritative receipt/SSV flow; never award durable value directly from an on-device callback.

## Run and verify
```bash
npm install --legacy-peer-deps
npm start                 # Expo on port 8083
npm run tunnel            # tunnel on port 8083
npm test -- --runInBand
npm run typecheck
npx expo install --check
```

## Builds
`eas.json` retains development APK, internal preview APK, and production app-bundle profiles. This repository has no EAS `projectId`, update URL, owner, remote, or production service credentials. Initialize a brand-new EAS project before building or publishing. Android/iOS identifier: `com.onyxmoon.marbleuniverse.volume2`.

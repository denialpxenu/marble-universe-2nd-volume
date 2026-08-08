# Volume II MVP Architecture

The app is deliberately local-first and standalone.

- `app/index.tsx`: screen composition, full-screen responder, pinch coordination, HUD.
- `src/game/tapGesture.ts`: pure eligibility state machine preventing pinch/move/UI drops.
- `src/game/zoom.ts`: shared zoom limits and pinch conversion.
- `src/game/economy.ts`: deterministic fifth-drop reward and balance cap.
- `src/skins/localSkins.ts`: catalog plus pure purchase/equip/parse semantics.
- `src/storage/localInventory.ts`: AsyncStorage adapter using a Volume-II-specific key.
- `src/render/UniverseScene.tsx`: native-safe cosmic visual prototype.

The copied multiplayer/auth/database implementation and deployment materials were removed. AdMob config scaffolding remains sample-ID-first, but no client-side rewarded grant is enabled. A future production economy needs a new backend and server-authoritative ad receipt/SSV validation.

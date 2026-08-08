# Marble Universe: Volume II — Agent Notes

## Scope
This repository is the standalone Expo SDK 54 app **Marble Universe: Volume II**. It is not Project Chalice and must never use Chalice's EAS project, Supabase project, migrations, credentials, package IDs, or deployment instructions.

## Product
- Full-screen stationary single-tap drops a marble; there is no primary drop button.
- Multi-touch/pinch, movement beyond the threshold, cancellation, and UI controls must not drop.
- Pinch and the zoom rail share clamped zoom behavior.
- Tokens, skin ownership, and equipped skin are explicitly **prototype/offline local persistence**. They are not secure or production commerce.
- AdMob scaffolding defaults to Google's sample IDs. Any future rewarded grant must remain test-only until a new server-authoritative backend validates rewards. Never grant durable value from an ad callback on-device.

## Identity and tooling
- Expo slug: `marble-universe-volume-2`; scheme: `marbleuniverse2`.
- Android/iOS ID: `com.onyxmoon.marbleuniverse.volume2`.
- WSL-native path: `/home/andrew/Projects/marble-universe-2nd-volume`.
- Dev port: 8083 (`npm start` or `npm run tunnel`).
- Dedicated EAS project: `@jatgp/marble-universe-volume-2`, project ID `3b5ae023-79ff-432b-9810-1bf7d2492f96`. It is intentionally separate from Project Chalice and Project Marbles.
- Install only when essential using `npm install --legacy-peer-deps`, then run `npx expo install --check`.

## Development
Strict TDD: add a focused failing test, record RED, implement, record GREEN. Run `npm test -- --runInBand` and `npm run typecheck`. Preserve Expo SDK 54/native/AdMob sample-ID scaffolding. Do not add backend coupling without an explicit architecture decision.

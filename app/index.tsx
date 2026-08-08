import React, { useCallback, useEffect, useRef, useState } from 'react';
import { GestureResponderEvent, Pressable, StyleSheet, Text, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { UniverseScene } from '../src/render/UniverseScene';
import { PrototypeSkinShop } from '../src/components/PrototypeSkinShop';
import { addPointer, beginTap, finishTap, moveTap, TapState } from '../src/game/tapGesture';
import { applyDropReward } from '../src/game/economy';
import { clampZoom, zoomFromPinch } from '../src/game/zoom';
import { defaultInventory, equipSkin, purchaseSkin, SKINS, SkinId } from '../src/skins/localSkins';
import { loadInventory, saveInventory } from '../src/storage/localInventory';

const point = (event: GestureResponderEvent) => ({ x: event.nativeEvent.pageX, y: event.nativeEvent.pageY });

export default function GameScreen() {
  const insets = useSafeAreaInsets();
  const [inventory, setInventory] = useState(defaultInventory);
  const [hydrated, setHydrated] = useState(false);
  const [shopOpen, setShopOpen] = useState(false);
  const [zoom, setZoom] = useState(1);
  const tap = useRef<TapState | null>(null);
  const pinchDistance = useRef<number | null>(null);
  const zoomAtPinch = useRef(1);
  const persistence = useRef(Promise.resolve());

  useEffect(() => {
    let active = true;
    void loadInventory().then(value => { if (active) { setInventory(value); setHydrated(true); } });
    return () => { active = false; };
  }, []);
  const persist = useCallback((next: typeof inventory) => {
    persistence.current = persistence.current.then(() => saveInventory(next), () => saveInventory(next));
  }, []);
  const updateInventory = useCallback((operation: (current: typeof inventory) => typeof inventory) => {
    setInventory(current => { const next = operation(current); if (next !== current) persist(next); return next; });
  }, [persist]);
  const drop = useCallback(() => updateInventory(current => {
    const drops = current.drops + 1;
    return { ...current, drops, tokens: applyDropReward(current.tokens, drops) };
  }), [updateInventory]);

  const beginPinch = (event: GestureResponderEvent) => {
    const [a, b] = event.nativeEvent.touches;
    if (!a || !b) return false;
    if (tap.current) tap.current = addPointer(tap.current);
    pinchDistance.current = Math.hypot(a.pageX - b.pageX, a.pageY - b.pageY);
    zoomAtPinch.current = zoom;
    return true;
  };
  const onStart = (event: GestureResponderEvent) => {
    if (beginPinch(event)) return;
    const p = point(event); tap.current = beginTap({ ...p, time: Date.now(), intercepted: false });
  };
  const onAdditionalTouch = (event: GestureResponderEvent) => { if (event.nativeEvent.touches.length > 1) beginPinch(event); };
  const onMove = (event: GestureResponderEvent) => {
    const touches = event.nativeEvent.touches;
    if (touches.length > 1) {
      if (tap.current) tap.current = addPointer(tap.current);
      const [a, b] = touches; const distance = Math.hypot(a.pageX - b.pageX, a.pageY - b.pageY);
      if (pinchDistance.current) setZoom(zoomFromPinch(zoomAtPinch.current, distance / pinchDistance.current));
    } else if (tap.current) tap.current = moveTap(tap.current, point(event));
  };
  const onEnd = (event: GestureResponderEvent) => {
    if (tap.current && finishTap(tap.current, { ...point(event), time: Date.now() })) drop();
    tap.current = null; pinchDistance.current = null;
  };
  const stopUiTouch = (event: GestureResponderEvent) => event.stopPropagation();

  return <View style={styles.root}>
    <UniverseScene drops={inventory.drops} skin={SKINS[inventory.equipped]} zoom={zoom} />
    <View testID="tap-to-drop-surface" accessible accessibilityLabel="Full screen tap to drop marble" style={StyleSheet.absoluteFill} onStartShouldSetResponder={() => hydrated} onResponderGrant={onStart} onResponderStart={onAdditionalTouch} onResponderMove={onMove} onResponderRelease={onEnd} onResponderTerminate={() => { tap.current = null; pinchDistance.current = null; }} />

    <View style={[styles.header, { top: insets.top + 14 }]} pointerEvents="box-none">
      <View pointerEvents="none"><Text style={styles.kicker}>ONYX MOON · VOLUME II</Text><Text style={styles.title}>MARBLE UNIVERSE</Text></View>
      <Pressable onTouchStart={stopUiTouch} accessibilityLabel="Open skin vault" onPress={() => setShopOpen(true)} style={styles.vault}><Text style={styles.vaultText}>◈ {inventory.tokens}  ·  VAULT</Text></Pressable>
    </View>

    <View style={styles.zoomRail} onTouchStart={stopUiTouch}>
      <Pressable accessibilityLabel="Zoom in" onPress={() => setZoom(z => clampZoom(z / 1.18))} style={styles.zoom}><Text style={styles.zoomText}>＋</Text></Pressable>
      <Pressable accessibilityLabel="Zoom out" onPress={() => setZoom(z => clampZoom(z * 1.18))} style={styles.zoom}><Text style={styles.zoomText}>−</Text></Pressable>
    </View>

    <View style={[styles.guide, { bottom: insets.bottom + 24 }]} pointerEvents="none"><Text style={styles.guideTitle}>TAP THE COSMOS TO DROP</Text><Text style={styles.guideCopy}>Every 5 drops earns ◈ 1 prototype token · Pinch to zoom</Text><Text style={styles.offline}>PROTOTYPE / OFFLINE PERSISTENCE</Text></View>
    <PrototypeSkinShop visible={shopOpen} inventory={inventory} onClose={() => setShopOpen(false)} onPurchase={(id: SkinId) => updateInventory(current => purchaseSkin(current, id))} onEquip={(id: SkinId) => updateInventory(current => equipSkin(current, id))} />
  </View>;
}

const styles = StyleSheet.create({
  root: { flex: 1, backgroundColor: '#070b18' },
  header: { position: 'absolute', left: 20, right: 20, flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  kicker: { color: '#67e8f9', fontSize: 9, fontWeight: '800', letterSpacing: 2.2 }, title: { color: '#f8fafc', fontSize: 21, fontWeight: '900', letterSpacing: 1.1, marginTop: 3 },
  vault: { paddingHorizontal: 13, paddingVertical: 11, backgroundColor: '#1e1b4bcc', borderRadius: 15, borderWidth: 1, borderColor: '#818cf866' }, vaultText: { color: '#e0e7ff', fontSize: 11, fontWeight: '800' },
  zoomRail: { position: 'absolute', right: 20, top: '42%', gap: 9 }, zoom: { width: 42, height: 42, borderRadius: 15, backgroundColor: '#172033dd', borderWidth: 1, borderColor: '#64748b66', alignItems: 'center', justifyContent: 'center' }, zoomText: { color: '#e2e8f0', fontSize: 22 },
  guide: { position: 'absolute', left: 24, right: 24, alignItems: 'center', padding: 16, borderRadius: 20, backgroundColor: '#0f172acc', borderWidth: 1, borderColor: '#6366f144' }, guideTitle: { color: '#f8fafc', fontSize: 13, fontWeight: '900', letterSpacing: 1.5 }, guideCopy: { color: '#94a3b8', fontSize: 11, marginTop: 7 }, offline: { color: '#818cf8', fontSize: 9, marginTop: 10, letterSpacing: 1.2, fontWeight: '800' },
});

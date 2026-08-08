import React from 'react';
import { StyleSheet, View } from 'react-native';
import { Skin } from '../skins/localSkins';

type Props = { drops: number; skin: Skin; zoom: number };

/** Lightweight native-safe cosmic playfield; retained 3D dependencies remain available for iteration. */
export function UniverseScene({ drops, skin, zoom }: Props) {
  const visible = Math.min(26, drops);
  const firstVisibleDrop = Math.max(1, drops - visible + 1);
  return (
    <View style={styles.space} pointerEvents="none">
      <View style={styles.glowA} />
      <View style={styles.glowB} />
      <View style={[styles.orbit, { transform: [{ scale: 1 / zoom }] }]}>
        {Array.from({ length: visible }, (_, index) => {
          const dropNumber = firstVisibleDrop + index;
          const angle = dropNumber * 2.399;
          const radius = 15 + Math.sqrt(index + 1) * 17;
          return <View key={dropNumber} testID="visible-marble" accessibilityLabel={`Marble drop ${dropNumber}`} style={[styles.marble, {
            backgroundColor: skin.colors[dropNumber % 2],
            left: 128 + Math.cos(angle) * radius,
            top: 128 + Math.sin(angle) * radius,
          }]}>{dropNumber === drops && <View testID={`marble-drop-${dropNumber}`} />}</View>;
        })}
        <View style={[styles.core, { borderColor: skin.colors[0] }]} />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  space: { ...StyleSheet.absoluteFillObject, backgroundColor: '#070b18', overflow: 'hidden' },
  glowA: { position: 'absolute', width: 360, height: 360, borderRadius: 180, backgroundColor: '#312e8155', top: 80, left: -130 },
  glowB: { position: 'absolute', width: 320, height: 320, borderRadius: 160, backgroundColor: '#0e749044', bottom: -90, right: -120 },
  orbit: { position: 'absolute', width: 280, height: 280, left: '50%', top: '48%', marginLeft: -140, marginTop: -140, borderWidth: 1, borderColor: '#818cf833', borderRadius: 140 },
  core: { position: 'absolute', width: 92, height: 92, left: 94, top: 94, borderRadius: 46, borderWidth: 2, backgroundColor: '#111827cc' },
  marble: { position: 'absolute', width: 22, height: 22, marginLeft: -11, marginTop: -11, borderRadius: 11, borderWidth: 2, borderColor: '#ffffff99' },
});

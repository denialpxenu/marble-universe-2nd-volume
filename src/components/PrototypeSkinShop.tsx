import React from 'react';
import { Modal, Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { Inventory, SKINS, SkinId } from '../skins/localSkins';

type Props = { visible: boolean; inventory: Inventory; onClose: () => void; onPurchase: (id: SkinId) => void; onEquip: (id: SkinId) => void };

export function PrototypeSkinShop({ visible, inventory, onClose, onPurchase, onEquip }: Props) {
  return <Modal visible={visible} transparent animationType="slide" onRequestClose={onClose}>
    <View style={styles.scrim} testID="skin-shop"><View style={styles.sheet}>
      <View style={styles.heading}><View><Text style={styles.eyebrow}>PROTOTYPE OFFLINE INVENTORY</Text><Text style={styles.title}>Astral Skin Vault</Text></View><Pressable accessibilityLabel="Close skin vault" onPress={onClose}><Text style={styles.close}>×</Text></Pressable></View>
      <Text style={styles.notice}>Tokens and purchases are local-only prototype data. They are not synced, transferable, or real-money items.</Text>
      <ScrollView>{Object.values(SKINS).map(skin => {
        const owned = inventory.owned.includes(skin.id); const equipped = inventory.equipped === skin.id;
        return <View key={skin.id} style={styles.card}><View style={[styles.swatch, { backgroundColor: skin.colors[0], borderColor: skin.colors[1] }]} /><View style={styles.info}><Text style={styles.name}>{skin.name}</Text><Text style={styles.cost}>{owned ? 'OWNED' : `◈ ${skin.cost}`}</Text></View><Pressable disabled={equipped || (!owned && inventory.tokens < skin.cost)} onPress={() => owned ? onEquip(skin.id) : onPurchase(skin.id)} style={({ pressed }) => [styles.action, (equipped || (!owned && inventory.tokens < skin.cost)) && styles.disabled, pressed && styles.pressed]}><Text style={styles.actionText}>{equipped ? 'EQUIPPED' : owned ? 'EQUIP' : 'UNLOCK'}</Text></Pressable></View>;
      })}</ScrollView>
    </View></View>
  </Modal>;
}
const styles = StyleSheet.create({ scrim: { flex: 1, justifyContent: 'flex-end', backgroundColor: '#020617aa' }, sheet: { maxHeight: '78%', padding: 22, backgroundColor: '#111827', borderTopLeftRadius: 28, borderTopRightRadius: 28, borderWidth: 1, borderColor: '#6366f155' }, heading: { flexDirection: 'row', justifyContent: 'space-between' }, eyebrow: { color: '#67e8f9', fontSize: 10, letterSpacing: 1.8, fontWeight: '800' }, title: { color: '#f8fafc', fontSize: 25, fontWeight: '800', marginTop: 4 }, close: { color: '#cbd5e1', fontSize: 34 }, notice: { color: '#94a3b8', fontSize: 12, lineHeight: 18, marginVertical: 14 }, card: { flexDirection: 'row', alignItems: 'center', padding: 14, marginBottom: 10, borderRadius: 16, backgroundColor: '#1e293b' }, swatch: { width: 42, height: 42, borderRadius: 21, borderWidth: 3 }, info: { flex: 1, marginLeft: 12 }, name: { color: '#f1f5f9', fontWeight: '700' }, cost: { color: '#a5b4fc', fontSize: 11, marginTop: 3 }, action: { backgroundColor: '#4f46e5', borderRadius: 10, paddingHorizontal: 13, paddingVertical: 9 }, disabled: { opacity: .38 }, pressed: { opacity: .7 }, actionText: { color: 'white', fontSize: 11, fontWeight: '800' } });

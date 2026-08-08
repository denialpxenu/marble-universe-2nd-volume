import AsyncStorage from '@react-native-async-storage/async-storage';
import { Inventory, parseInventory } from '../skins/localSkins';

export const INVENTORY_KEY = 'mu2.prototype.inventory.v1';
export const loadInventory = async (): Promise<Inventory> => {
  try { return parseInventory(await AsyncStorage.getItem(INVENTORY_KEY)); }
  catch { return parseInventory(null); }
};
export const saveInventory = async (value: Inventory): Promise<void> => {
  try { await AsyncStorage.setItem(INVENTORY_KEY, JSON.stringify(value)); } catch { /* process state remains usable */ }
};

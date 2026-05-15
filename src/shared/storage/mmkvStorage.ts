import { createMMKV } from "react-native-mmkv";

const storage = createMMKV();

export function getStorageItem<T>(key: string, fallback: T): T {
  const raw = storage.getString(key);
  if (raw === undefined) return fallback;
  try {
    return JSON.parse(raw) as T;
  } catch {
    return fallback;
  }
}

export function setStorageItem<T>(key: string, value: T): void {
  storage.set(key, JSON.stringify(value));
}

export function removeStorageItem(key: string): void {
  storage.remove(key);
}

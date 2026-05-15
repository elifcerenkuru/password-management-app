import * as Clipboard from "expo-clipboard";

export async function copyToClipboard(
  value: string,
  label: string,
  onCopy?: (message: string) => void,
): Promise<void> {
  await Clipboard.setStringAsync(value);
  onCopy?.(`${label} kopyalandı!`);
}

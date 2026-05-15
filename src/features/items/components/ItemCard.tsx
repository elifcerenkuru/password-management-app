import React, { memo, useState } from "react";
import { StyleSheet, Text, View } from "react-native";

import { useAppTheme } from "../../../shared/theme/useAppTheme";
import { Item } from "../types/itemTypes";
import { maskPassword } from "../utils/itemDisplayUtils";
import { copyToClipboard } from "../utils/copyToClipboard";
import ActionIcon from "./ActionIcon";

type ItemCardProps = {
  item: Item;
  tagText: string;
  onCopy: (message: string) => void;
};

function ItemCard({ item, tagText, onCopy }: ItemCardProps) {
  const theme = useAppTheme();
  const [passwordVisible, setPasswordVisible] = useState(false);

  return (
    <View
      style={[
        styles.card,
        {
          backgroundColor: theme.colors.surface,
          borderColor: theme.colors.border,
        },
      ]}
    >
      <View style={styles.row}>
        <Text
          style={[styles.name, { color: theme.colors.textPrimary }]}
          numberOfLines={1}
        >
          {item.name}
        </Text>

        <ActionIcon
          iconName="copy-outline"
          onPress={() => copyToClipboard(item.name, "Ad", onCopy)}
        />
      </View>

      <View style={[styles.infoBlock, styles.row]}>
        <Text
          style={[styles.password, { color: theme.colors.primary }]}
          numberOfLines={1}
        >
          {passwordVisible ? item.password : maskPassword(item.password)}
        </Text>

        <ActionIcon
          iconName={passwordVisible ? "eye-outline" : "eye-off-outline"}
          onPress={() => setPasswordVisible((prev) => !prev)}
        />

        <ActionIcon
          iconName="copy-outline"
          onPress={() => copyToClipboard(item.password, "Şifre", onCopy)}
        />
      </View>

      <View style={styles.infoBlock}>
        <Text
          style={[styles.description, { color: theme.colors.textSecondary }]}
          numberOfLines={2}
        >
          {item.description?.trim() || "Açıklama bulunmuyor."}
        </Text>
      </View>

      <View style={styles.infoBlock}>
        <Text
          style={[styles.tags, { color: theme.colors.textSecondary }]}
          numberOfLines={2}
        >
          Etiketler: {tagText}
        </Text>
      </View>
    </View>
  );
}

export default memo(ItemCard);

const styles = StyleSheet.create({
  card: {
    borderWidth: 1,
    borderRadius: 16,
    padding: 16,
    marginBottom: 12,
  },
  row: {
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
  },
  name: {
    flex: 1,
    fontSize: 18,
    fontWeight: "700",
  },
  infoBlock: {
    marginTop: 10,
  },
  password: {
    flex: 1,
    fontSize: 16,
    letterSpacing: 2,
  },
  description: {
    fontSize: 14,
    lineHeight: 20,
  },
  tags: {
    fontSize: 14,
    lineHeight: 20,
  },
});

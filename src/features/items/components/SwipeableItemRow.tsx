import React, { useRef, useEffect, memo } from "react";
import { Pressable, StyleSheet, Text } from "react-native";
import Swipeable from "react-native-gesture-handler/Swipeable";
import { Ionicons } from "@expo/vector-icons";

import { useAppTheme } from "../../../shared/theme/useAppTheme";
import { Item } from "../types/itemTypes";
import ItemCard from "./ItemCard";

type Props = {
  item: Item;
  tagText: string;
  onCopy: (message: string) => void;
  onDelete: (itemId: string) => void;
  onPress: (itemId: string) => void;
};

function SwipeableItemRow({ item, tagText, onCopy, onDelete, onPress }: Props) {
  const theme = useAppTheme();
  const swipeableRef = useRef<Swipeable>(null);

  useEffect(() => {
    swipeableRef.current?.close();
  }, [item.id]);

  const handleDelete = () => {
    swipeableRef.current?.close();
    onDelete(item.id);
  };

  const renderRightActions = () => (
    <Pressable
      onPress={handleDelete}
      style={[styles.deleteAction, { backgroundColor: theme.colors.danger }]}
    >
      <Ionicons name="trash-outline" size={22} color={theme.colors.white} />
      <Text style={[styles.deleteText, { color: theme.colors.white }]}>
        Sil
      </Text>
    </Pressable>
  );

  return (
    <Swipeable
      ref={swipeableRef}
      renderRightActions={renderRightActions}
      rightThreshold={60}
      overshootRight={false}
    >
      <Pressable style={styles.cardWrapper} onPress={() => onPress(item.id)}>
        <ItemCard item={item} tagText={tagText} onCopy={onCopy} />
      </Pressable>
    </Swipeable>
  );
}

export default memo(SwipeableItemRow);

const styles = StyleSheet.create({
  cardWrapper: {
    backgroundColor: "transparent",
  },
  deleteAction: {
    width: 80,
    marginBottom: 12,
    borderRadius: 16,
    alignItems: "center",
    justifyContent: "center",
    gap: 4,
  },
  deleteText: {
    fontSize: 12,
    fontWeight: "600",
  },
});

import React, { useCallback } from "react";
import {
  ActivityIndicator,
  RefreshControl,
  StyleSheet,
  Text,
  View,
} from "react-native";
import { FlashList } from "@shopify/flash-list";

import { useAppTheme } from "../../../shared/theme/useAppTheme";
import { Item } from "../types/itemTypes";
import SwipeableItemRow from "./SwipeableItemRow";
import { getTagText } from "../utils/itemDisplayUtils";

type ListProps = {
  items: Item[];
  tagNameById: Record<string, string>;
  refreshing: boolean;
  loadingMore: boolean;
  hasMoreItems: boolean;
  onRefresh: () => void;
  onLoadMore: () => void;
  onCopy: (message: string) => void;
  onDelete: (itemId: string) => void;
  onItemPress: (itemId: string) => void;
};

export default function List({
  items,
  tagNameById,
  refreshing,
  loadingMore,
  hasMoreItems,
  onRefresh,
  onLoadMore,
  onCopy,
  onDelete,
  onItemPress,
}: ListProps) {
  const theme = useAppTheme();

  const renderItem = useCallback(
    ({ item }: { item: Item }) => (
      <SwipeableItemRow
        item={item}
        tagText={getTagText(item.tagIds, tagNameById)}
        onCopy={onCopy}
        onDelete={onDelete}
        onPress={onItemPress}
      />
    ),
    [tagNameById, onCopy, onDelete, onItemPress],
  );

  const renderFooter = useCallback(() => {
    if (loadingMore) {
      return (
        <View style={styles.loadMoreContainer}>
          <ActivityIndicator size="small" color={theme.colors.primary} />
        </View>
      );
    }

    if (!hasMoreItems && items.length > 0) {
      return (
        <Text
          style={[styles.footerInfo, { color: theme.colors.textSecondary }]}
        >
          Tüm kayıtlar yüklendi.
        </Text>
      );
    }

    return null;
  }, [
    hasMoreItems,
    items.length,
    loadingMore,
    theme.colors.primary,
    theme.colors.textSecondary,
  ]);

  return (
    <FlashList
      data={items}
      renderItem={renderItem}
      keyExtractor={(item) => item.id}
      extraData={tagNameById}
      showsVerticalScrollIndicator={false}
      contentContainerStyle={styles.listContent}
      onEndReached={onLoadMore}
      onEndReachedThreshold={0.3}
      ListFooterComponent={renderFooter}
      refreshControl={
        <RefreshControl
          refreshing={refreshing}
          onRefresh={onRefresh}
          tintColor={theme.colors.primary}
        />
      }
    />
  );
}

const styles = StyleSheet.create({
  listContent: {
    paddingBottom: 8,
  },
  loadMoreContainer: {
    paddingVertical: 16,
    alignItems: "center",
    justifyContent: "center",
  },
  footerInfo: {
    paddingVertical: 16,
    textAlign: "center",
    fontSize: 13,
  },
});

import React, { useCallback } from "react";
import { Alert, StyleSheet, View } from "react-native";
import { useNavigation } from "@react-navigation/native";
import { NativeStackNavigationProp } from "@react-navigation/native-stack";

import { useAppDispatch } from "../../../app/store/hooks";
import { lock } from "../../auth/slice/authSlice";
import { deleteItemThunk } from "../slice/itemsThunks";
import { AppStackParamList } from "../../../app/navigation/types";

import ScreenContainer from "../../../shared/components/ScreenContainer";
import CopyToast from "../../../shared/components/CopyToast";
import Header from "../components/Header";
import State from "../components/State";
import List from "../components/List";
import ItemSearchInput from "../components/ItemSearchInput";

import { useHomeScreenData } from "../hooks/useHomeScreenData";
import { useCopyFeedback } from "../hooks/useCopyFeedback";

export default function HomeScreen() {
  const dispatch = useAppDispatch();
  const navigation =
    useNavigation<NativeStackNavigationProp<AppStackParamList, "Home">>();

  const { copyFeedback, showCopyFeedback } = useCopyFeedback();

  const {
    items,
    allItemsCount,
    totalCount,
    tagNameById,
    loading,
    refreshing,
    loadingMore,
    error,
    hasMore,
    refreshData,
    loadMoreItems,
  } = useHomeScreenData();

  const handleLock = useCallback(() => {
    dispatch(lock());
  }, [dispatch]);

  const handleDeleteItem = useCallback(
    (itemId: string) => {
      Alert.alert("Kaydı Sil", "Bu kaydı silmek istediğinizden emin misiniz?", [
        { text: "Vazgeç", style: "cancel" },
        {
          text: "Sil",
          style: "destructive",
          onPress: async () => {
            try {
              await dispatch(deleteItemThunk(itemId)).unwrap();
            } catch {
              Alert.alert("Hata", "Kayıt silinemedi. Lütfen tekrar deneyin.");
            }
          },
        },
      ]);
    },
    [dispatch],
  );

  const handleNavigateToAddItem = useCallback(() => {
    navigation.navigate("AddItem");
  }, [navigation]);

  const handleNavigateToEditItem = useCallback(
    (itemId: string) => {
      navigation.navigate("EditItem", { itemId });
    },
    [navigation],
  );

  const handleNavigateToTags = useCallback(() => {
    navigation.navigate("Tags");
  }, [navigation]);

  const renderContent = () => {
    if (loading) {
      return <State type="loading" />;
    }

    if (error) {
      return <State type="error" errorMessage={error} onRetry={refreshData} />;
    }

    if (items.length === 0 && allItemsCount > 0) {
      return <State type="noResults" />;
    }

    if (items.length === 0) {
      return <State type="empty" />;
    }

    return (
      <List
        items={items}
        tagNameById={tagNameById}
        refreshing={refreshing}
        loadingMore={loadingMore}
        hasMoreItems={hasMore}
        onRefresh={refreshData}
        onLoadMore={loadMoreItems}
        onCopy={showCopyFeedback}
        onDelete={handleDeleteItem}
        onItemPress={handleNavigateToEditItem}
      />
    );
  };

  return (
    <ScreenContainer>
      <View style={styles.container}>
        <Header
          totalCount={totalCount}
          visibleCount={items.length}
          onAddPress={handleNavigateToAddItem}
          onTagsPress={handleNavigateToTags}
          onLockPress={handleLock}
        />

        <ItemSearchInput />

        <View style={styles.content}>{renderContent()}</View>
      </View>

      <CopyToast message={copyFeedback} />
    </ScreenContainer>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    paddingTop: 16,
    paddingBottom: 16,
  },
  content: {
    flex: 1,
  },
});

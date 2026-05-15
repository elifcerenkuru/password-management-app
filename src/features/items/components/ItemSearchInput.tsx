import React, { useState } from "react";
import { StyleSheet, TextInput, TouchableOpacity, View } from "react-native";
import { Ionicons } from "@expo/vector-icons";

import { useAppDispatch, useAppSelector } from "../../../app/store/hooks";
import { setSearchText } from "../slice/itemsSlice";
import {
  selectSearchText,
  selectSelectedTagIds,
} from "../selectors/itemsSelectors";
import { useAppTheme } from "../../../shared/theme/useAppTheme";
import FilterModal from "./FilterModal";

export default function ItemSearchInput() {
  const dispatch = useAppDispatch();
  const searchText = useAppSelector(selectSearchText);
  const selectedTagIds = useAppSelector(selectSelectedTagIds);
  const { colors } = useAppTheme();

  const [filterVisible, setFilterVisible] = useState(false);

  const hasActiveFilters = selectedTagIds.length > 0;

  return (
    <>
      <View
        style={[
          styles.container,
          { backgroundColor: colors.surface, borderColor: colors.border },
        ]}
      >
        <Ionicons
          name="search-outline"
          size={18}
          color={colors.placeholder}
          style={styles.searchIcon}
        />

        <TextInput
          style={[styles.input, { color: colors.textPrimary }]}
          value={searchText}
          onChangeText={(text) => dispatch(setSearchText(text))}
          placeholder="Ara..."
          placeholderTextColor={colors.placeholder}
          autoCapitalize="none"
          autoCorrect={false}
          clearButtonMode="while-editing"
          returnKeyType="search"
        />

        <TouchableOpacity
          onPress={() => setFilterVisible(true)}
          style={styles.filterBtn}
          activeOpacity={0.7}
          hitSlop={{ top: 8, bottom: 8, left: 8, right: 8 }}
        >
          <Ionicons
            name="options-outline"
            size={20}
            color={hasActiveFilters ? colors.primary : colors.placeholder}
          />
          {hasActiveFilters && (
            <View style={[styles.badge, { backgroundColor: colors.primary }]} />
          )}
        </TouchableOpacity>
      </View>

      <FilterModal
        visible={filterVisible}
        onClose={() => setFilterVisible(false)}
      />
    </>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: "row",
    alignItems: "center",
    borderWidth: 1,
    borderRadius: 10,
    paddingHorizontal: 10,
    height: 42,
    marginBottom: 8,
  },
  searchIcon: {
    marginRight: 6,
  },
  input: {
    flex: 1,
    fontSize: 15,
    paddingVertical: 0,
  },
  filterBtn: {
    marginLeft: 8,
    position: "relative",
  },
  badge: {
    position: "absolute",
    top: -2,
    right: -2,
    width: 7,
    height: 7,
    borderRadius: 4,
  },
});

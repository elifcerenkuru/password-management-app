import { createSelector } from "@reduxjs/toolkit";
import type { RootState } from "../../../app/store/store";

export const selectItems = (state: RootState) => state.items.items;
export const selectSearchText = (state: RootState) => state.items.searchText;
export const selectSelectedTagIds = (state: RootState) => state.items.selectedTagIds;

export const selectFilteredItems = createSelector(
  [selectItems, selectSearchText, selectSelectedTagIds],
  (items, searchText, selectedTagIds) => {
    const normalizedSearch = searchText.trim().toLowerCase();

    return items.filter((item) => {
      const matchesSearch =
        normalizedSearch === "" ||
        (item.name ?? "").toLowerCase().includes(normalizedSearch) ||
        (item.description ?? "").toLowerCase().includes(normalizedSearch);

      const matchesTags =
        selectedTagIds.length === 0 ||
        selectedTagIds.every((tagId) => item.tagIds.includes(tagId));

      return matchesSearch && matchesTags;
    });
  },
);

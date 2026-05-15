import { createSlice, PayloadAction } from "@reduxjs/toolkit";
import type { RootState } from "../../../app/store/store";
import type { ItemsState } from "./itemsStateTypes";
import {
  createItemThunk,
  deleteItemThunk,
  fetchItemsInitial,
  loadMoreItems,
  refreshItems,
  updateItemThunk,
} from "./itemsThunks";

const FETCH_ERROR = "Veriler yüklenemedi. Lütfen tekrar deneyin.";

function setFirstPageData(
  state: ItemsState,
  items: ItemsState["items"],
  total: number,
) {
  state.items = items;
  state.totalCount = total;
  state.page = 1;
  state.hasMore = items.length < total;
}

const initialState: ItemsState = {
  items: [],
  page: 1,
  totalCount: 0,
  hasMore: true,
  loading: false,
  refreshing: false,
  loadingMore: false,
  error: null,
  searchText: "",
  selectedTagIds: [],
};

const itemsSlice = createSlice({
  name: "items",
  initialState,
  reducers: {
    removeTagFromItems(state, action: PayloadAction<string>) {
      state.items = state.items.map((item) => ({
        ...item,
        tagIds: item.tagIds.filter((id) => id !== action.payload),
      }));
    },
    setSearchText(state, action: PayloadAction<string>) {
      state.searchText = action.payload;
    },
    setSelectedTagIds(state, action: PayloadAction<string[]>) {
      state.selectedTagIds = action.payload;
    },
    clearFilters(state) {
      state.searchText = "";
      state.selectedTagIds = [];
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchItemsInitial.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchItemsInitial.fulfilled, (state, action) => {
        state.loading = false;
        setFirstPageData(state, action.payload.items, action.payload.total);
      })
      .addCase(fetchItemsInitial.rejected, (state) => {
        state.loading = false;
        state.error = FETCH_ERROR;
      });

    builder
      .addCase(refreshItems.pending, (state) => {
        state.refreshing = true;
        state.error = null;
      })
      .addCase(refreshItems.fulfilled, (state, action) => {
        state.refreshing = false;
        setFirstPageData(state, action.payload.items, action.payload.total);
      })
      .addCase(refreshItems.rejected, (state) => {
        state.refreshing = false;
        state.error = FETCH_ERROR;
      });

    builder
      .addCase(loadMoreItems.pending, (state) => {
        state.loadingMore = true;
        state.error = null;
      })
      .addCase(loadMoreItems.fulfilled, (state, action) => {
        state.loadingMore = false;
        state.items.push(...action.payload.items);
        state.totalCount = action.payload.total;
        state.page = action.payload.nextPage;
        state.hasMore = state.items.length < action.payload.total;
      })
      .addCase(loadMoreItems.rejected, (state) => {
        state.loadingMore = false;
        state.error = FETCH_ERROR;
      });

    builder.addCase(createItemThunk.fulfilled, (state, action) => {
      state.items.unshift(action.payload);
      state.totalCount += 1;
    });

    builder.addCase(updateItemThunk.fulfilled, (state, action) => {
      const index = state.items.findIndex((i) => i.id === action.payload.id);
      if (index !== -1) {
        state.items[index] = action.payload;
      }
    });

    builder.addCase(deleteItemThunk.fulfilled, (state, action) => {
      state.items = state.items.filter((i) => i.id !== action.payload);
      state.totalCount = Math.max(0, state.totalCount - 1);
    });
  },
});

export const selectItemsState = (state: RootState) => state.items;

export const {
  removeTagFromItems,
  setSearchText,
  setSelectedTagIds,
  clearFilters,
} = itemsSlice.actions;

export default itemsSlice.reducer;

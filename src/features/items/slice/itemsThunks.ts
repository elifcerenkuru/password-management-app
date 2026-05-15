import { createAsyncThunk } from "@reduxjs/toolkit";
import { getItems, postItem, putItem, removeItem } from "../api/itemsApi";
import { Item } from "../types/itemTypes";
import type {
  LoadMoreResult,
  PageResult,
  ThunkConfig,
} from "./itemsStateTypes";
import { ITEMS_PAGE_SIZE } from "../constants/itemsConstants";

export const fetchItemsInitial = createAsyncThunk<
  PageResult,
  void,
  ThunkConfig
>(
  "items/fetchItemsInitial",
  async () => getItems({ page: 1, limit: ITEMS_PAGE_SIZE }),
  {
    condition: (_, { getState }) => {
      const { loading, items } = getState().items;
      return !loading && items.length === 0;
    },
  },
);

export const refreshItems = createAsyncThunk<PageResult, void, ThunkConfig>(
  "items/refreshItems",
  async () => getItems({ page: 1, limit: ITEMS_PAGE_SIZE }),
  {
    condition: (_, { getState }) => {
      const { loading, refreshing } = getState().items;
      return !loading && !refreshing;
    },
  },
);

export const loadMoreItems = createAsyncThunk<
  LoadMoreResult,
  void,
  ThunkConfig
>(
  "items/loadMoreItems",
  async (_, { getState }) => {
    const { page } = getState().items;
    const nextPage = page + 1;
    const result = await getItems({ page: nextPage, limit: ITEMS_PAGE_SIZE });
    return { items: result.items, total: result.total, nextPage };
  },
  {
    condition: (_, { getState }) => {
      const { loading, refreshing, loadingMore, hasMore } = getState().items;
      return !loading && !refreshing && !loadingMore && hasMore;
    },
  },
);

export const createItemThunk = createAsyncThunk<Item, Item>(
  "items/createItem",
  async (item) => postItem(item),
);

export const updateItemThunk = createAsyncThunk<Item, Item>(
  "items/updateItem",
  async (item) => putItem(item),
);

export const deleteItemThunk = createAsyncThunk<string, string>(
  "items/deleteItem",
  async (id) => {
    await removeItem(id);
    return id;
  },
);

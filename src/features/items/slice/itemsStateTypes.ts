import { Item } from "../types/itemTypes";
import type { RootState } from "../../../app/store/store";

export interface ItemsState {
  items: Item[];
  page: number;
  totalCount: number;
  hasMore: boolean;
  loading: boolean;
  refreshing: boolean;
  loadingMore: boolean;
  error: string | null;
  searchText: string;
  selectedTagIds: string[];
}

export type ThunkConfig = { state: RootState };

export type PageResult = { items: Item[]; total: number };
export type LoadMoreResult = PageResult & { nextPage: number };

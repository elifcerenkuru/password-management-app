import { useCallback, useEffect, useMemo } from "react";

import { useAppDispatch, useAppSelector } from "../../../app/store/hooks";
import { selectItemsState } from "../slice/itemsSlice";
import { selectFilteredItems, selectItems } from "../selectors/itemsSelectors";
import { buildTagNameMap } from "../utils/itemDisplayUtils";
import {
  fetchItemsInitial,
  loadMoreItems,
  refreshItems,
} from "../slice/itemsThunks";

export function useHomeScreenData() { 
  const dispatch = useAppDispatch();

  const {
    totalCount,
    hasMore,
    loading,
    refreshing,
    loadingMore,
    error,
  } = useAppSelector(selectItemsState);

  const filteredItems = useAppSelector(selectFilteredItems);
  const allItems = useAppSelector(selectItems);

  const tags = useAppSelector((state) => state.tags.tags);

  const tagNameById = useMemo(() => buildTagNameMap(tags), [tags]);

  useEffect(() => {
    dispatch(fetchItemsInitial());
  }, [dispatch]);

  const refreshData = useCallback(() => {
    dispatch(refreshItems());
  }, [dispatch]);

  const handleLoadMore = useCallback(() => {
    if (loading || refreshing || loadingMore || !hasMore) return;
    dispatch(loadMoreItems());
  }, [dispatch, hasMore, loading, loadingMore, refreshing]);

  return {
    items: filteredItems,
    allItemsCount: allItems.length,
    totalCount,
    tagNameById,
    loading,
    refreshing,
    loadingMore,
    error,
    hasMore,
    refreshData,
    loadMoreItems: handleLoadMore,
  };
}

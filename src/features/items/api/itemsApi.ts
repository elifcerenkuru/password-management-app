import { apiClient } from "../../../shared/api/clients";
import { Item } from "../types/itemTypes";

export type GetItemsParams = {
  page: number;
  limit: number;
};

export type GetItemsResult = {
  items: Item[];
  total: number;
};

export async function getItems(
  params: GetItemsParams,
): Promise<GetItemsResult> {
  const response = await apiClient.get<Item[]>("/items", {
    params: {
      _page: params.page,
      _limit: params.limit,
      _sort: "createdAt",
      _order: "desc",
    },
  });

  const rawTotal = response.headers["x-total-count"];
  const total = rawTotal ? Number(rawTotal) : response.data.length;

  return { items: response.data, total };
}

export async function postItem(item: Item): Promise<Item> {
  const response = await apiClient.post<Item>("/items", item);
  return response.data;
}

export async function putItem(item: Item): Promise<Item> {
  const response = await apiClient.put<Item>(`/items/${item.id}`, item);
  return response.data;
}

export async function removeItem(id: string): Promise<void> {
  await apiClient.delete(`/items/${id}`);
}

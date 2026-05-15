import { createSlice, PayloadAction } from "@reduxjs/toolkit";
import type { RootState } from "../../../app/store/store";
import { initialTags } from "../mocks/tagsMock";
import { Tag } from "../types/tagTypes";

type TagsState = {
  tags: Tag[];
};

const initialState: TagsState = {
  tags: initialTags,
};

const tagsSlice = createSlice({
  name: "tags",
  initialState,
  reducers: {
    addTag: (state, action: PayloadAction<Tag>) => {
      state.tags.unshift(action.payload);
    },
    updateTag: (state, action: PayloadAction<Tag>) => {
      const index = state.tags.findIndex((tag) => tag.id === action.payload.id);

      if (index !== -1) {
        state.tags[index] = action.payload;
      }
    },
    deleteTag: (state, action: PayloadAction<string>) => {
      state.tags = state.tags.filter((tag) => tag.id !== action.payload);
    },
  },
});

export const { addTag, updateTag, deleteTag } = tagsSlice.actions;
export const selectTags = (state: RootState) => state.tags.tags;
export default tagsSlice.reducer;

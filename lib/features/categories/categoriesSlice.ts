import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import type { Category } from '@/lib/types';
import { api } from '@/lib/api';

interface CategoriesState {
  items: Category[];
  loading: boolean;
  error: string | null;
}

const initialState: CategoriesState = {
  items: [],
  loading: false,
  error: null,
};

export const fetchCategories = createAsyncThunk(
  'categories/fetchCategories',
  async (_, { rejectWithValue }) => {
    try {
      return await api.get<Category[]>('/categories');
    } catch (err) {
      return rejectWithValue((err as Error).message);
    }
  }
);

export const createCategory = createAsyncThunk(
  'categories/createCategory',
  async (data: { name: string; color: string }, { rejectWithValue }) => {
    try {
      return await api.post<Category>('/categories', data);
    } catch (err) {
      return rejectWithValue((err as Error).message);
    }
  }
);

export const deleteCategory = createAsyncThunk(
  'categories/deleteCategory',
  async (id: string, { rejectWithValue }) => {
    try {
      await api.delete(`/categories/${id}`);
      return id;
    } catch (err) {
      return rejectWithValue((err as Error).message);
    }
  }
);

const categoriesSlice = createSlice({
  name: 'categories',
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder.addCase(fetchCategories.pending, (state) => {
      state.loading = true;
    });
    builder.addCase(fetchCategories.fulfilled, (state, action) => {
      state.loading = false;
      state.items = action.payload;
    });
    builder.addCase(fetchCategories.rejected, (state, action) => {
      state.loading = false;
      state.error = action.payload as string;
    });

    builder.addCase(createCategory.fulfilled, (state, action) => {
      state.items.push(action.payload);
    });

    builder.addCase(deleteCategory.fulfilled, (state, action) => {
      state.items = state.items.filter((c) => c.id !== action.payload);
    });
  },
});

export default categoriesSlice.reducer;

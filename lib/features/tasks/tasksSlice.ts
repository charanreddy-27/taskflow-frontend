import { createSlice, createAsyncThunk, PayloadAction } from '@reduxjs/toolkit';
import type { Task, TaskFilters, TaskFormData } from '@/lib/types';
import { api } from '@/lib/api';

interface TasksState {
  items: Task[];
  currentTask: Task | null;
  loading: boolean;
  error: string | null;
  filters: TaskFilters;
}

const initialState: TasksState = {
  items: [],
  currentTask: null,
  loading: false,
  error: null,
  filters: {
    status: '',
    priority: '',
    search: '',
  },
};

export const fetchTasks = createAsyncThunk(
  'tasks/fetchTasks',
  async (filters: TaskFilters, { rejectWithValue }) => {
    try {
      const params = new URLSearchParams();
      if (filters.status) params.set('status', filters.status);
      if (filters.priority) params.set('priority', filters.priority);
      if (filters.search) params.set('search', filters.search);

      const query = params.toString() ? `?${params.toString()}` : '';
      return await api.get<Task[]>(`/tasks${query}`);
    } catch (err) {
      return rejectWithValue((err as Error).message);
    }
  }
);

export const fetchTask = createAsyncThunk(
  'tasks/fetchTask',
  async (id: string, { rejectWithValue }) => {
    try {
      return await api.get<Task>(`/tasks/${id}`);
    } catch (err) {
      return rejectWithValue((err as Error).message);
    }
  }
);

export const createTask = createAsyncThunk(
  'tasks/createTask',
  async (taskData: TaskFormData, { rejectWithValue }) => {
    try {
      return await api.post<Task>('/tasks', taskData);
    } catch (err) {
      return rejectWithValue((err as Error).message);
    }
  }
);

export const updateTask = createAsyncThunk(
  'tasks/updateTask',
  async ({ id, data }: { id: string; data: Partial<TaskFormData> }, { rejectWithValue }) => {
    try {
      return await api.put<Task>(`/tasks/${id}`, data);
    } catch (err) {
      return rejectWithValue((err as Error).message);
    }
  }
);

export const deleteTask = createAsyncThunk(
  'tasks/deleteTask',
  async (id: string, { rejectWithValue }) => {
    try {
      await api.delete(`/tasks/${id}`);
      return id;
    } catch (err) {
      return rejectWithValue((err as Error).message);
    }
  }
);

const tasksSlice = createSlice({
  name: 'tasks',
  initialState,
  reducers: {
    setFilters(state, action: PayloadAction<Partial<TaskFilters>>) {
      state.filters = { ...state.filters, ...action.payload };
    },
    clearFilters(state) {
      state.filters = { status: '', priority: '', search: '' };
    },
    clearCurrentTask(state) {
      state.currentTask = null;
    },
    clearError(state) {
      state.error = null;
    },
  },
  extraReducers: (builder) => {
    // Fetch tasks
    builder.addCase(fetchTasks.pending, (state) => {
      state.loading = true;
      state.error = null;
    });
    builder.addCase(fetchTasks.fulfilled, (state, action) => {
      state.loading = false;
      state.items = action.payload;
    });
    builder.addCase(fetchTasks.rejected, (state, action) => {
      state.loading = false;
      state.error = action.payload as string;
    });

    // Fetch single task
    builder.addCase(fetchTask.fulfilled, (state, action) => {
      state.currentTask = action.payload;
    });

    // Create task
    builder.addCase(createTask.pending, (state) => {
      state.loading = true;
    });
    builder.addCase(createTask.fulfilled, (state, action) => {
      state.loading = false;
      state.items.unshift(action.payload);
    });
    builder.addCase(createTask.rejected, (state, action) => {
      state.loading = false;
      state.error = action.payload as string;
    });

    // Update task
    builder.addCase(updateTask.fulfilled, (state, action) => {
      const index = state.items.findIndex((t) => t.id === action.payload.id);
      if (index !== -1) state.items[index] = action.payload;
      state.currentTask = action.payload;
    });

    // Delete task
    builder.addCase(deleteTask.fulfilled, (state, action) => {
      state.items = state.items.filter((t) => t.id !== action.payload);
    });
  },
});

export const { setFilters, clearFilters, clearCurrentTask, clearError } = tasksSlice.actions;
export default tasksSlice.reducer;

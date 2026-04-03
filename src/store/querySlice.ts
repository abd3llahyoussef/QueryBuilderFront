import { createSlice, PayloadAction } from '@reduxjs/toolkit';

export interface SavedQuery {
  id: number;
  name: string;
  query: string;
  user_id: number;
  table_id: number;
}

interface QueryState {
  currentGeneratedQuery: string | null;
  savedQueries: SavedQuery[];
  isLoading: boolean;
  error: string | null;
}

const initialState: QueryState = {
  currentGeneratedQuery: null,
  savedQueries: [],
  isLoading: false,
  error: null,
};

const querySlice = createSlice({
  name: 'query',
  initialState,
  reducers: {
    setCurrentGeneratedQuery: (state, action: PayloadAction<string>) => {
      state.currentGeneratedQuery = action.payload;
    },
    setSavedQueries: (state, action: PayloadAction<SavedQuery[]>) => {
      state.savedQueries = action.payload;
    },
    addSavedQuery: (state, action: PayloadAction<SavedQuery>) => {
      state.savedQueries.push(action.payload);
    },
    setQueryLoading: (state, action: PayloadAction<boolean>) => {
      state.isLoading = action.payload;
    },
    setQueryError: (state, action: PayloadAction<string | null>) => {
      state.error = action.payload;
    },
    clearGeneratedQuery: (state) => {
      state.currentGeneratedQuery = null;
    },
  },
});

export const { setCurrentGeneratedQuery, setSavedQueries, addSavedQuery, setQueryLoading, setQueryError, clearGeneratedQuery } = querySlice.actions;
export default querySlice.reducer;

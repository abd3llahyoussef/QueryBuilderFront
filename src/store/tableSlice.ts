import { createSlice, PayloadAction } from '@reduxjs/toolkit';

export interface Field {
  id: number;
  name: string;
  type: string;
  table_id: number;
}

export interface Table {
  id: number;
  name: string;
  user_id: number;
  fields: Field[];
}

interface TableState {
  tables: Table[];
  isLoading: boolean;
  error: string | null;
}

const initialState: TableState = {
  tables: [],
  isLoading: false,
  error: null,
};

const tableSlice = createSlice({
  name: 'table',
  initialState,
  reducers: {
    setTables: (state, action: PayloadAction<Table[]>) => {
      state.tables = action.payload.map(table => ({
        ...table,
        fields: table.fields || []
      }));
    },
    addTable: (state, action: PayloadAction<Table>) => {
      state.tables.push({
        ...action.payload,
        fields: action.payload.fields || []
      });
    },
    addFieldToTable: (state, action: PayloadAction<Field>) => {
      const tableIndex = state.tables.findIndex(t => t.id === action.payload.table_id);
      if (tableIndex !== -1) {
        if (!state.tables[tableIndex].fields) {
          state.tables[tableIndex].fields = [];
        }
        state.tables[tableIndex].fields.push(action.payload);
      }
    },
    setTableLoading: (state, action: PayloadAction<boolean>) => {
      state.isLoading = action.payload;
    },
    setTableError: (state, action: PayloadAction<string | null>) => {
      state.error = action.payload;
    },
  },
});

export const { setTables, addTable, addFieldToTable, setTableLoading, setTableError } = tableSlice.actions;
export default tableSlice.reducer;

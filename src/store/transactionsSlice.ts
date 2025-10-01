import { createSlice, PayloadAction } from "@reduxjs/toolkit";

interface Transaction {
  id: string;
  type: "income" | "expense";
  category: string;
  amount: number;
  date: string;
}

interface TransactionsState {
  list: Transaction[];
}

// Default initial state for SSR
const initialState: TransactionsState = {
  list: [], // Start with an empty list during SSR
};

const transactionsSlice = createSlice({
  name: "transactions",
  initialState,
  reducers: {
    addTransaction: (state, action: PayloadAction<Transaction>) => {
      state.list.push(action.payload);
      if (typeof window !== "undefined") {
        localStorage.setItem("transactions", JSON.stringify(state.list)); // Save to localStorage
      }
    },
    deleteTransaction: (state, action: PayloadAction<string>) => {
      state.list = state.list.filter((t) => t.id !== action.payload);
      if (typeof window !== "undefined") {
        localStorage.setItem("transactions", JSON.stringify(state.list)); // Save to localStorage
      }
    },
    loadTransactionsFromLocalStorage: (state) => {
      if (typeof window !== "undefined") {
        const data = localStorage.getItem("transactions");
        state.list = data ? JSON.parse(data) : [];
      }
    },
  },
});

export const {
  addTransaction,
  deleteTransaction,
  loadTransactionsFromLocalStorage,
} = transactionsSlice.actions;
export default transactionsSlice.reducer;
import { createSlice, PayloadAction } from "@reduxjs/toolkit";

interface CategoriesState {
  income: string[];
  expense: string[];
}

// Default initial state for SSR
const initialState: CategoriesState = {
  income: ["Salary", "Investments"], // Default categories for SSR
  expense: ["Food", "Travel", "Shopping"],
};

const categoriesSlice = createSlice({
  name: "categories",
  initialState,
  reducers: {
    addCategory: (
      state,
      action: PayloadAction<{ type: "income" | "expense"; name: string }>
    ) => {
      const { type, name } = action.payload;
      if (!state[type].includes(name)) {
        state[type].push(name);
        if (typeof window !== "undefined") {
          localStorage.setItem("categories", JSON.stringify(state)); // Save to localStorage
        }
      }
    },
    deleteCategory: (
      state,
      action: PayloadAction<{ type: "income" | "expense"; name: string }>
    ) => {
      const { type, name } = action.payload;
      state[type] = state[type].filter((cat) => cat !== name);
      if (typeof window !== "undefined") {
        localStorage.setItem("categories", JSON.stringify(state)); // Save to localStorage
      }
    },
    loadCategoriesFromLocalStorage: (state) => {
      if (typeof window !== "undefined") {
        const data = localStorage.getItem("categories");
        if (data) {
          const parsedData = JSON.parse(data);
          state.income = parsedData.income || [];
          state.expense = parsedData.expense || [];
        }
      }
    },
  },
});

export const { addCategory, deleteCategory, loadCategoriesFromLocalStorage } =
  categoriesSlice.actions;
export default categoriesSlice.reducer;
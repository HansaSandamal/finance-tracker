"use client";
import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { RootState } from "../../store";
import { addCategory, deleteCategory, loadCategoriesFromLocalStorage } from "../../store/categoriesSlice";

export default function CategoryManager() {
    const [newCategory, setNewCategory] = useState("");
    const [type, setType] = useState<"income" | "expense">("income");
    const categories = useSelector((state: RootState) => state.categories);
    const dispatch = useDispatch();

    useEffect(() => {
        dispatch(loadCategoriesFromLocalStorage()); // Load categories after hydration
    }, [dispatch]);

    const handleAddCategory = () => {
        if (newCategory.trim() === "") return;
        dispatch(addCategory({ type, name: newCategory.trim() }));
        setNewCategory("");
    };

    const handleDeleteCategory = (type: "income" | "expense", name: string) => {
        dispatch(deleteCategory({ type, name }));
    };

    return (
        <div className="p-4 md:p-6">
            <h1 className="text-2xl font-bold mb-4">Manage Categories</h1>
            <div className="flex flex-col md:flex-row gap-2 mb-4">
                <input
                    type="text"
                    value={newCategory}
                    onChange={(e) => setNewCategory(e.target.value)}
                    placeholder="Enter category name"
                    className="p-2 border rounded-md flex-1 focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
                <select
                    value={type}
                    onChange={(e) => setType(e.target.value as "income" | "expense")}
                    className="p-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                >
                    <option value="income">Income</option>
                    <option value="expense">Expense</option>
                </select>
                <button
                    onClick={handleAddCategory}
                    className="px-4 py-2 bg-blue-500 text-white rounded-md hover:bg-blue-600 focus:outline-none focus:ring-2 focus:ring-blue-500"
                >
                    Add
                </button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                    <h2 className="text-lg font-semibold mb-2">Income Categories</h2>
                    <ul className="space-y-2">
                        {categories.income.map((cat) => (
                            <li
                                key={cat}
                                className="flex justify-between p-2 border rounded-md"
                            >
                                <span>{cat}</span>
                                <button
                                    onClick={() => handleDeleteCategory("income", cat)}
                                    className="text-red-500 hover:underline"
                                >
                                    Delete
                                </button>
                            </li>
                        ))}
                    </ul>
                </div>
                <div>
                    <h2 className="text-lg font-semibold mb-2">Expense Categories</h2>
                    <ul className="space-y-2">
                        {categories.expense.map((cat) => (
                            <li
                                key={cat}
                                className="flex justify-between p-2 border rounded-md"
                            >
                                <span>{cat}</span>
                                <button
                                    onClick={() => handleDeleteCategory("expense", cat)}
                                    className="text-red-500 hover:underline"
                                >
                                    Delete
                                </button>
                            </li>
                        ))}
                    </ul>
                </div>
            </div>
        </div>
    );
}
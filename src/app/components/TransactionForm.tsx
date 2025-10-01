"use client";
import { useState, useRef, useEffect, useCallback } from "react";
import { useDispatch, useSelector } from "react-redux";
import { addTransaction } from "../../store/transactionsSlice";
import { v4 as uuid } from "uuid";
import { RootState } from "@/store";

export default function TransactionForm() {
    const [amount, setAmount] = useState<number>(0);
    const [type, setType] = useState<"income" | "expense">("expense");
    const [category, setCategory] = useState("Food");
    const [error, setError] = useState<string | null>(null);
    const inputRef = useRef<HTMLInputElement>(null);

    const dispatch = useDispatch();
    const categories = useSelector((state: RootState) =>
        type === "income" ? state.categories.income : state.categories.expense
    );

    // auto-focus on amount input
    useEffect(() => {
        inputRef.current?.focus();
    }, []);

    // reset category when type changes
    useEffect(() => {
        if (categories.length > 0) {
            setCategory(categories[0]);
        }
    }, [type, categories]);

    const handleSubmit = useCallback(
        (e: React.FormEvent) => {
            e.preventDefault();
            if (amount <= 0) {
                setError("Amount must be greater than zero.");
                return;
            }
            setError(null);
            dispatch(
                addTransaction({
                    id: uuid(),
                    type,
                    category,
                    amount,
                    date: new Date().toISOString(),
                })
            );
            setAmount(0);
            inputRef.current?.focus();
        },
        [dispatch, type, category, amount]
    );

    const handleReset = () => {
        setAmount(0);
        setType("expense");
        setCategory("Food");
        setError(null);
        inputRef.current?.focus();
    };

    return (
        <form
            onSubmit={handleSubmit}
            className="flex flex-col gap-4 p-0 bg-white max-w-md"
        >
            <h2 className="text-xl font-semibold text-gray-700 mt-10">Add Transaction</h2>
            {error && <p className="text-red-500 text-sm">{error}</p>}
            <div className="flex flex-col md:flex-row items-center gap-4">
                <input
                    ref={inputRef}
                    type="number"
                    value={amount}
                    onChange={(e) => setAmount(Number(e.target.value))}
                    placeholder="Enter amount"
                    aria-label="Amount"
                    className="p-2 border rounded-md w-full md:w-auto focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
                <select
                    value={type}
                    onChange={(e) => setType(e.target.value as "income" | "expense")}
                    aria-label="Transaction Type"
                    className="p-2 border rounded-md w-full md:w-auto focus:outline-none focus:ring-2 focus:ring-blue-500"
                >
                    <option value="income">Income</option>
                    <option value="expense">Expense</option>
                </select>
                <select
                    value={category}
                    onChange={(e) => setCategory(e.target.value)}
                    aria-label="Category"
                    className="p-2 border rounded-md w-full md:w-auto focus:outline-none focus:ring-2 focus:ring-blue-500"
                >
                    {categories.map((cat) => (
                        <option key={cat} value={cat}>
                            {cat}
                        </option>
                    ))}
                </select>
                <button
                    type="submit"
                    className="px-4 py-2 bg-blue-500 text-white rounded-md hover:bg-blue-600 focus:outline-none focus:ring-2 focus:ring-blue-500 w-full md:w-auto"
                >
                    Add
                </button>
                <button
                    type="button"
                    onClick={handleReset}
                    className="px-4 py-2 bg-gray-300 text-gray-700 rounded-md hover:bg-gray-400 focus:outline-none focus:ring-2 focus:ring-gray-400 w-full md:w-auto"
                >
                    Reset
                </button>
            </div>
        </form>
    );
}
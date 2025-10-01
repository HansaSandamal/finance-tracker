"use client";
import { useDispatch, useSelector } from "react-redux";
import { RootState } from "../../store";
import { useEffect, useMemo } from "react";
import TransactionForm from "../components/TransactionForm";
import LineChart from "../components/LineChart";
import { loadTransactionsFromLocalStorage } from "@/store/transactionsSlice";

export default function DashboardPage() {
    const transactions = useSelector((state: RootState) => state.transactions.list);
    const dispatch = useDispatch();
    const { income, expense, balance } = useMemo(() => {
        let income = 0, expense = 0;
        transactions.forEach((t) => {
            if (t.type === "income") income += t.amount;
            else expense += t.amount;
        });
        return { income, expense, balance: income - expense };
    }, [transactions]);

    useEffect(() => {
        dispatch(loadTransactionsFromLocalStorage());
    }, [dispatch]);

    return (
        <div className="p-6">
            <h1 className="text-2xl font-bold mb-4">Dashboard</h1>

            <div className="grid grid-cols-3 gap-4 mb-6">
                <div className="p-4 bg-green-100 rounded">
                    <h2 className="font-semibold">Total Income</h2>
                    <p className="text-xl text-green-700">+LKR.{income}</p>
                </div>
                <div className="p-4 bg-red-100 rounded">
                    <h2 className="font-semibold">Total Expense</h2>
                    <p className="text-xl text-red-700">-LKR.{expense}</p>
                </div>
                <div className="p-4 bg-blue-100 rounded">
                    <h2 className="font-semibold">Balance</h2>
                    <p className="text-xl text-blue-700">LKR.{balance}</p>
                </div>
            </div>
            {/* Quick Add Transaction */}
            <TransactionForm />
            {/* Expense/Income Chart */}
            <div className="my-10 border-t pt-6">
                <LineChart transactions={transactions} />
            </div>
            {/* Recent Transactions */}
            <h2 className="text-xl font-semibold text-gray-700 mt-10 mb-5">Recent Transactions</h2>
            {transactions.length === 0 ? (
                <p className="text-gray-600">No transactions added yet.</p>
            ) : (<ul className="space-y-2">
                {transactions.slice(-5).reverse().map((t) => (
                    <li key={t.id} className="flex justify-between p-2 border rounded">
                        <span>{t.category} ({t.type})</span>
                        <span className={t.type === "income" ? "text-green-600" : "text-red-600"}>
                            {t.type === "income" ? "+" : "-"}LKR.{t.amount}
                        </span>
                    </li>
                ))}
            </ul>)}
        </div>
    );
}

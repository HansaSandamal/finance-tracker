"use client";
import { useSelector, useDispatch } from "react-redux";
import { RootState } from "../../store";
import { deleteTransaction } from "../../store/transactionsSlice";

export default function TransactionsPage() {
  const transactions = useSelector((state: RootState) => state.transactions.list);
  const dispatch = useDispatch();

  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold mb-4">Transactions</h1>

      {transactions.length === 0 ? (
        <p className="text-gray-600">No transactions added yet.</p>
      ) : (
        <ul className="space-y-2">
          {transactions.map((t) => (
            <li
              key={t.id}
              className="flex justify-between items-center p-3 border rounded bg-white shadow-sm"
            >
              <div>
                <p className="font-medium">
                  {t.category} ({t.type})
                </p>
                <p className="text-sm text-gray-500">
                  {new Date(t.date).toLocaleDateString()}
                </p>
              </div>
              <div className="flex items-center gap-4">
                <span
                  className={`font-semibold ${
                    t.type === "income" ? "text-green-600" : "text-red-600"
                  }`}
                >
                  {t.type === "income" ? "+" : "-"}LKR.{t.amount}
                </span>
                <button
                  onClick={() => dispatch(deleteTransaction(t.id))}
                  className="px-3 py-1 text-sm bg-red-500 text-white rounded hover:bg-red-600"
                >
                  Delete
                </button>
              </div>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

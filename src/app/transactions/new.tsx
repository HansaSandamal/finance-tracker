"use client";
import TransactionForm from "../components/TransactionForm";

export default function NewTransactionPage() {
  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold mb-4">Add New Transaction</h1>
      <TransactionForm />
    </div>
  );
}

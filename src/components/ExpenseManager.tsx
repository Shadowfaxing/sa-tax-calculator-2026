
import React, { useState } from 'react';
import { ExpenseItem } from '../utils/saTax2026';

interface ExpenseManagerProps {
    items: ExpenseItem[];
    onItemsChange: (items: ExpenseItem[]) => void;
}

const CATEGORIES = [
    { value: 'home_office', label: 'Home Office' },
    { value: 'travel', label: 'Travel / Vehicle' },
    { value: 'phone_data', label: 'Phone & Data' },
    { value: 'equipment', label: 'Equipment / Software' },
    { value: 'other', label: 'Other' },
];

export default function ExpenseManager({ items = [], onItemsChange }: ExpenseManagerProps) {
    const [newItem, setNewItem] = useState<Partial<ExpenseItem>>({
        description: '',
        category: 'other',
        amount: 0,
        date: new Date().toISOString().split('T')[0],
    });

    const handleAdd = () => {
        if (!newItem.description || !newItem.amount) return;

        const item: ExpenseItem = {
            id: Math.random().toString(36).substr(2, 9),
            description: newItem.description,
            category: newItem.category as any,
            amount: Number(newItem.amount),
            date: newItem.date || new Date().toISOString().split('T')[0],
        };

        onItemsChange([...items, item]);
        setNewItem({
            description: '',
            category: 'other',
            amount: 0,
            date: new Date().toISOString().split('T')[0],
        });
    };

    const handleDelete = (id: string) => {
        onItemsChange(items.filter((i) => i.id !== id));
    };

    const downloadCSV = () => {
        const headers = ['Date', 'Description', 'Category', 'Amount (R)'];
        const rows = items.map(item => [
            item.date,
            `"${item.description.replace(/"/g, '""')}"`, // Escape quotes
            CATEGORIES.find(c => c.value === item.category)?.label || item.category,
            item.amount.toFixed(2)
        ]);

        const csvContent = [
            headers.join(','),
            ...rows.map(row => row.join(','))
        ].join('\n');

        const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
        const url = URL.createObjectURL(blob);
        const link = document.createElement('a');
        link.setAttribute('href', url);
        link.setAttribute('download', 'tax_deductibles_log.csv');
        link.style.visibility = 'hidden';
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
    };

    const totalExpenses = items.reduce((sum, item) => sum + item.amount, 0);

    return (
        <div className="bg-slate-50 rounded-xl p-4 border border-slate-200 space-y-6">
            <div className="flex justify-between items-center">
                <h5 className="text-sm font-semibold text-slate-700 uppercase tracking-wider">
                    Expense Log
                </h5>
                {items.length > 0 && (
                    <button
                        onClick={downloadCSV}
                        className="text-xs flex items-center gap-1 text-blue-600 hover:text-blue-800 font-medium"
                    >
                        <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" /><polyline points="7 10 12 15 17 10" /><line x1="12" y1="15" x2="12" y2="3" /></svg>
                        Download CSV
                    </button>
                )}
            </div>

            {/* Add New Item Form */}
            <div className="grid grid-cols-1 md:grid-cols-12 gap-3 items-end bg-white p-3 rounded-lg border border-slate-200 shadow-sm">
                <div className="md:col-span-2">
                    <label className="block text-xs font-medium text-slate-500 mb-1">Date</label>
                    <input
                        type="date"
                        value={newItem.date}
                        onChange={(e) => setNewItem({ ...newItem, date: e.target.value })}
                        className="w-full rounded border-slate-300 border px-2 py-1.5 text-sm"
                    />
                </div>
                <div className="md:col-span-4">
                    <label className="block text-xs font-medium text-slate-500 mb-1">Description</label>
                    <input
                        type="text"
                        value={newItem.description}
                        onChange={(e) => setNewItem({ ...newItem, description: e.target.value })}
                        placeholder="e.g. New Laptop"
                        className="w-full rounded border-slate-300 border px-2 py-1.5 text-sm"
                    />
                </div>
                <div className="md:col-span-3">
                    <label className="block text-xs font-medium text-slate-500 mb-1">Category</label>
                    <select
                        value={newItem.category}
                        onChange={(e) => setNewItem({ ...newItem, category: e.target.value as any })}
                        className="w-full rounded border-slate-300 border px-2 py-1.5 text-sm"
                    >
                        {CATEGORIES.map(c => (
                            <option key={c.value} value={c.value}>{c.label}</option>
                        ))}
                    </select>
                </div>
                <div className="md:col-span-2">
                    <label className="block text-xs font-medium text-slate-500 mb-1">Amount (R)</label>
                    <input
                        type="number"
                        value={newItem.amount || ''}
                        onChange={(e) => setNewItem({ ...newItem, amount: Number(e.target.value) })}
                        placeholder="0.00"
                        className="w-full rounded border-slate-300 border px-2 py-1.5 text-sm"
                    />
                </div>
                <div className="md:col-span-1">
                    <button
                        onClick={handleAdd}
                        disabled={!newItem.description || !newItem.amount}
                        className="w-full bg-blue-600 text-white rounded p-1.5 h-[34px] flex items-center justify-center hover:bg-blue-700 disabled:opacity-50 disabled:cursor-not-allowed"
                        title="Add Expense"
                    >
                        <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><line x1="12" y1="5" x2="12" y2="19" /><line x1="5" y1="12" x2="19" y2="12" /></svg>
                    </button>
                </div>
            </div>

            {/* List */}
            <div className="space-y-2">
                {items.length === 0 ? (
                    <div className="text-center py-6 text-slate-400 text-sm italic border-2 border-dashed border-slate-200 rounded-lg">
                        No expenses added yet. Add items above to track your deductions.
                    </div>
                ) : (
                    <div className="overflow-hidden rounded-lg border border-slate-200">
                        <table className="min-w-full divide-y divide-slate-200">
                            <thead className="bg-slate-100">
                                <tr>
                                    <th className="px-3 py-2 text-left text-xs font-medium text-slate-500 uppercase tracking-wider">Date</th>
                                    <th className="px-3 py-2 text-left text-xs font-medium text-slate-500 uppercase tracking-wider">Description</th>
                                    <th className="px-3 py-2 text-left text-xs font-medium text-slate-500 uppercase tracking-wider">Category</th>
                                    <th className="px-3 py-2 text-right text-xs font-medium text-slate-500 uppercase tracking-wider">Amount</th>
                                    <th className="px-3 py-2 text-right text-xs font-medium text-slate-500 uppercase tracking-wider"></th>
                                </tr>
                            </thead>
                            <tbody className="bg-white divide-y divide-slate-200">
                                {items.map((item) => (
                                    <tr key={item.id}>
                                        <td className="px-3 py-2 whitespace-nowrap text-xs text-slate-500">{item.date}</td>
                                        <td className="px-3 py-2 whitespace-nowrap text-sm text-slate-800 font-medium">{item.description}</td>
                                        <td className="px-3 py-2 whitespace-nowrap text-xs text-slate-500">
                                            {CATEGORIES.find(c => c.value === item.category)?.label}
                                        </td>
                                        <td className="px-3 py-2 whitespace-nowrap text-sm text-slate-800 text-right">
                                            R {item.amount.toFixed(2)}
                                        </td>
                                        <td className="px-3 py-2 whitespace-nowrap text-right text-sm font-medium">
                                            <button
                                                onClick={() => handleDelete(item.id)}
                                                className="text-red-400 hover:text-red-600"
                                            >
                                                <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polyline points="3 6 5 6 21 6" /><path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2" /></svg>
                                            </button>
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                            <tfoot className="bg-slate-50">
                                <tr>
                                    <td colSpan={3} className="px-3 py-2 text-right text-xs font-bold text-slate-700 uppercase">Total Deductions</td>
                                    <td className="px-3 py-2 text-right text-sm font-bold text-slate-900">R {totalExpenses.toFixed(2)}</td>
                                    <td></td>
                                </tr>
                            </tfoot>
                        </table>
                    </div>
                )}
            </div>
        </div>
    );
}

import React, { useState } from 'react';

interface Subscription {
    id: string;
    name: string;
    category: 'equipment' | 'other';
    monthlyRate: number;
    activeMonths: boolean[]; // 12 booleans for each month
}

interface SubscriptionManagerProps {
    subscriptions: Subscription[];
    onSubscriptionsChange: (subs: Subscription[]) => void;
}

const MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];

export default function SubscriptionManager({ subscriptions, onSubscriptionsChange }: SubscriptionManagerProps) {
    const [newSub, setNewSub] = useState<Partial<Subscription>>({
        name: '',
        category: 'equipment',
        monthlyRate: 0,
        activeMonths: Array(12).fill(true), // Default: all months active
    });

    const handleAddSubscription = () => {
        if (!newSub.name || !newSub.monthlyRate) return;

        const subscription: Subscription = {
            id: Math.random().toString(36).substr(2, 9),
            name: newSub.name,
            category: newSub.category as any,
            monthlyRate: Number(newSub.monthlyRate),
            activeMonths: newSub.activeMonths || Array(12).fill(true),
        };

        onSubscriptionsChange([...subscriptions, subscription]);
        setNewSub({
            name: '',
            category: 'equipment',
            monthlyRate: 0,
            activeMonths: Array(12).fill(true),
        });
    };

    const handleRemoveSubscription = (id: string) => {
        onSubscriptionsChange(subscriptions.filter(s => s.id !== id));
    };

    const handleToggleMonth = (subscriptionId: string, monthIndex: number) => {
        const updated = subscriptions.map(sub => {
            if (sub.id === subscriptionId) {
                const newActiveMonths = [...sub.activeMonths];
                newActiveMonths[monthIndex] = !newActiveMonths[monthIndex];
                return { ...sub, activeMonths: newActiveMonths };
            }
            return sub;
        });
        onSubscriptionsChange(updated);
    };

    const calculateAnnualCost = (sub: Subscription) => {
        const activeMonthCount = sub.activeMonths.filter(Boolean).length;
        return sub.monthlyRate * activeMonthCount;
    };

    const getTotalAnnualCost = () => {
        return subscriptions.reduce((total, sub) => total + calculateAnnualCost(sub), 0);
    };

    return (
        <div className="bg-slate-50 rounded-xl p-4 border border-slate-200 space-y-6">
            <div className="flex justify-between items-center">
                <div>
                    <h5 className="text-sm font-semibold text-slate-700 uppercase tracking-wider">
                        Recurring Subscriptions
                    </h5>
                    <p className="text-xs text-slate-500 mt-0.5">Track monthly software, tools, and services</p>
                </div>
                {subscriptions.length > 0 && (
                    <div className="text-right">
                        <p className="text-xs text-slate-500">Total Annual Cost</p>
                        <p className="text-lg font-bold text-slate-800">R {getTotalAnnualCost().toFixed(2)}</p>
                    </div>
                )}
            </div>

            {/* Add New Subscription Form */}
            <div className="bg-white p-4 rounded-lg border border-slate-200 space-y-3">
                <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
                    <div>
                        <label className="block text-xs font-medium text-slate-500 mb-1">Subscription Name</label>
                        <input
                            type="text"
                            value={newSub.name}
                            onChange={(e) => setNewSub({ ...newSub, name: e.target.value })}
                            placeholder="e.g. Adobe Creative Cloud"
                            className="w-full rounded border-slate-300 border px-2 py-1.5 text-sm"
                        />
                    </div>
                    <div>
                        <label className="block text-xs font-medium text-slate-500 mb-1">Monthly Rate (R)</label>
                        <input
                            type="number"
                            value={newSub.monthlyRate || ''}
                            onChange={(e) => setNewSub({ ...newSub, monthlyRate: Number(e.target.value) })}
                            placeholder="0.00"
                            className="w-full rounded border-slate-300 border px-2 py-1.5 text-sm"
                        />
                    </div>
                    <div>
                        <label className="block text-xs font-medium text-slate-500 mb-1">Category</label>
                        <select
                            value={newSub.category}
                            onChange={(e) => setNewSub({ ...newSub, category: e.target.value as any })}
                            className="w-full rounded border-slate-300 border px-2 py-1.5 text-sm"
                        >
                            <option value="equipment">Software/Equipment</option>
                            <option value="other">Other Services</option>
                        </select>
                    </div>
                </div>

                <div>
                    <label className="block text-xs font-medium text-slate-500 mb-2">Active Months (Click to toggle)</label>
                    <div className="flex flex-wrap gap-1">
                        {MONTHS.map((month, index) => (
                            <button
                                key={month}
                                onClick={() => {
                                    const newActiveMonths = [...(newSub.activeMonths || Array(12).fill(true))];
                                    newActiveMonths[index] = !newActiveMonths[index];
                                    setNewSub({ ...newSub, activeMonths: newActiveMonths });
                                }}
                                className={`px-2 py-1 text-xs rounded transition-colors ${(newSub.activeMonths || Array(12).fill(true))[index]
                                        ? 'bg-blue-500 text-white'
                                        : 'bg-slate-200 text-slate-400'
                                    }`}
                            >
                                {month}
                            </button>
                        ))}
                    </div>
                    <p className="text-[10px] text-slate-400 mt-1">
                        Selected: {(newSub.activeMonths || Array(12).fill(true)).filter(Boolean).length} months
                    </p>
                </div>

                <button
                    onClick={handleAddSubscription}
                    disabled={!newSub.name || !newSub.monthlyRate}
                    className="w-full bg-blue-600 text-white rounded py-2 text-sm font-medium hover:bg-blue-700 disabled:opacity-50 disabled:cursor-not-allowed"
                >
                    Add Subscription
                </button>
            </div>

            {/* Subscriptions List */}
            {subscriptions.length === 0 ? (
                <div className="text-center py-6 text-slate-400 text-sm italic border-2 border-dashed border-slate-200 rounded-lg bg-white">
                    No subscriptions added yet. Add recurring expenses like Adobe, ChatGPT, hosting, etc.
                </div>
            ) : (
                <div className="space-y-3">
                    {subscriptions.map((sub) => (
                        <div key={sub.id} className="bg-white rounded-lg border border-slate-200 p-3">
                            <div className="flex justify-between items-start mb-2">
                                <div className="flex-1">
                                    <h6 className="font-semibold text-slate-800 text-sm">{sub.name}</h6>
                                    <p className="text-xs text-slate-500">
                                        R{sub.monthlyRate.toFixed(2)}/month • {sub.activeMonths.filter(Boolean).length} months active
                                    </p>
                                </div>
                                <div className="flex items-center gap-2">
                                    <div className="text-right">
                                        <p className="text-xs text-slate-500">Annual Total</p>
                                        <p className="text-sm font-bold text-slate-800">R {calculateAnnualCost(sub).toFixed(2)}</p>
                                    </div>
                                    <button
                                        onClick={() => handleRemoveSubscription(sub.id)}
                                        className="text-red-400 hover:text-red-600 p-1"
                                    >
                                        <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                                            <polyline points="3 6 5 6 21 6" /><path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2" />
                                        </svg>
                                    </button>
                                </div>
                            </div>

                            <div className="flex flex-wrap gap-1 mt-2">
                                {MONTHS.map((month, index) => (
                                    <button
                                        key={month}
                                        onClick={() => handleToggleMonth(sub.id, index)}
                                        className={`px-1.5 py-0.5 text-[10px] rounded transition-colors ${sub.activeMonths[index]
                                                ? 'bg-green-100 text-green-700 border border-green-300'
                                                : 'bg-slate-100 text-slate-400 border border-slate-200'
                                            }`}
                                        title={`${month}: ${sub.activeMonths[index] ? 'Active' : 'Inactive'}`}
                                    >
                                        {month}
                                    </button>
                                ))}
                            </div>
                        </div>
                    ))}
                </div>
            )}

            <div className="bg-blue-50 border border-blue-200 rounded-lg p-3 text-xs text-blue-700">
                <p className="font-semibold mb-1">💡 Pro Tip</p>
                <p>
                    Click month buttons to indicate which months you had the subscription.
                    Annual total is calculated automatically and added to your "Equipment / Software" deductions.
                </p>
            </div>
        </div>
    );
}

export { type Subscription };

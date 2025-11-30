import React, { useState } from 'react';

interface MonthlyIncome {
    [month: string]: number; // Key is like "2025-03", value is income amount
}

interface MonthlyIncomeTrackerProps {
    monthlyIncome: MonthlyIncome;
    onChange: (income: MonthlyIncome) => void;
    onAnnualTotalChange: (total: number) => void;
}

// SA Tax Year: March to February
const TAX_YEAR_MONTHS = [
    { key: '2025-03', label: 'Mar 2025', shortLabel: 'Mar' },
    { key: '2025-04', label: 'Apr 2025', shortLabel: 'Apr' },
    { key: '2025-05', label: 'May 2025', shortLabel: 'May' },
    { key: '2025-06', label: 'Jun 2025', shortLabel: 'Jun' },
    { key: '2025-07', label: 'Jul 2025', shortLabel: 'Jul' },
    { key: '2025-08', label: 'Aug 2025', shortLabel: 'Aug' },
    { key: '2025-09', label: 'Sep 2025', shortLabel: 'Sep' },
    { key: '2025-10', label: 'Oct 2025', shortLabel: 'Oct' },
    { key: '2025-11', label: 'Nov 2025', shortLabel: 'Nov' },
    { key: '2025-12', label: 'Dec 2025', shortLabel: 'Dec' },
    { key: '2026-01', label: 'Jan 2026', shortLabel: 'Jan' },
    { key: '2026-02', label: 'Feb 2026', shortLabel: 'Feb' },
];

export default function MonthlyIncomeTracker({ monthlyIncome, onChange, onAnnualTotalChange }: MonthlyIncomeTrackerProps) {
    const [viewMode, setViewMode] = useState<'grid' | 'table'>('grid');

    const handleMonthChange = (monthKey: string, value: number) => {
        const updated = { ...monthlyIncome, [monthKey]: value };
        onChange(updated);

        // Calculate and report annual total
        const total = Object.values(updated).reduce((sum, val) => sum + (val || 0), 0);
        onAnnualTotalChange(total);
    };

    const annualTotal = Object.values(monthlyIncome).reduce((sum, val) => sum + (val || 0), 0);
    const monthsWithIncome = Object.values(monthlyIncome).filter(val => val > 0).length;
    const averageIncome = monthsWithIncome > 0 ? annualTotal / monthsWithIncome : 0;

    const formatCurrency = (value: number) => {
        return new Intl.NumberFormat('en-ZA', {
            style: 'currency',
            currency: 'ZAR',
            minimumFractionDigits: 0,
            maximumFractionDigits: 0,
        }).format(value);
    };

    const getCurrentMonth = () => {
        const now = new Date();
        const year = now.getFullYear();
        const month = String(now.getMonth() + 1).padStart(2, '0');
        return `${year}-${month}`;
    };

    const currentMonth = getCurrentMonth();

    return (
        <div className="bg-gradient-to-br from-green-50 to-emerald-50 rounded-xl border border-green-200 p-5 shadow-sm">
            <div className="flex items-start justify-between mb-4">
                <div className="flex items-center gap-2">
                    <div className="w-10 h-10 bg-green-600 rounded-lg flex items-center justify-center">
                        <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2">
                            <rect x="3" y="4" width="18" height="18" rx="2" ry="2" />
                            <line x1="16" y1="2" x2="16" y2="6" />
                            <line x1="8" y1="2" x2="8" y2="6" />
                            <line x1="3" y1="10" x2="21" y2="10" />
                        </svg>
                    </div>
                    <div>
                        <h4 className="text-base font-semibold text-slate-800 flex items-center gap-2">
                            📅 Monthly Income Tracker
                            <span className="text-xs font-normal bg-green-100 text-green-800 px-2 py-0.5 rounded-full">
                                Tax Year 2025/26
                            </span>
                        </h4>
                        <p className="text-xs text-slate-600">Track your actual income as you earn it (March → February)</p>
                    </div>
                </div>
                <div className="flex gap-1">
                    <button
                        onClick={() => setViewMode('grid')}
                        className={`px-2 py-1 text-xs rounded ${viewMode === 'grid' ? 'bg-green-600 text-white' : 'bg-white text-slate-600'}`}
                    >
                        Grid
                    </button>
                    <button
                        onClick={() => setViewMode('table')}
                        className={`px-2 py-1 text-xs rounded ${viewMode === 'table' ? 'bg-green-600 text-white' : 'bg-white text-slate-600'}`}
                    >
                        Table
                    </button>
                </div>
            </div>

            {/* Statistics Row */}
            <div className="grid grid-cols-3 gap-3 mb-4">
                <div className="bg-white rounded-lg p-3 border border-green-200">
                    <p className="text-xs text-slate-500 mb-1">Annual Total</p>
                    <p className="text-lg font-bold text-green-800">{formatCurrency(annualTotal)}</p>
                </div>
                <div className="bg-white rounded-lg p-3 border border-green-200">
                    <p className="text-xs text-slate-500 mb-1">Average (Active)</p>
                    <p className="text-lg font-bold text-slate-800">{formatCurrency(averageIncome)}</p>
                </div>
                <div className="bg-white rounded-lg p-3 border border-green-200">
                    <p className="text-xs text-slate-500 mb-1">Months Tracked</p>
                    <p className="text-lg font-bold text-slate-800">{monthsWithIncome}/12</p>
                </div>
            </div>

            {/* Grid View */}
            {viewMode === 'grid' && (
                <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3">
                    {TAX_YEAR_MONTHS.map((month) => {
                        const isCurrentMonth = month.key === currentMonth;
                        const hasIncome = monthlyIncome[month.key] > 0;

                        return (
                            <div
                                key={month.key}
                                className={`bg-white rounded-lg p-3 border-2 transition-all ${isCurrentMonth
                                        ? 'border-green-500 shadow-md'
                                        : hasIncome
                                            ? 'border-green-300'
                                            : 'border-slate-200'
                                    }`}
                            >
                                <label className={`block text-xs font-medium mb-1 ${isCurrentMonth ? 'text-green-700' : 'text-slate-600'}`}>
                                    {month.label}
                                    {isCurrentMonth && <span className="ml-1 text-[10px] bg-green-500 text-white px-1.5 py-0.5 rounded">Now</span>}
                                </label>
                                <div className="relative">
                                    <span className="absolute left-2 top-1/2 -translate-y-1/2 text-slate-400 text-sm">R</span>
                                    <input
                                        type="number"
                                        value={monthlyIncome[month.key] || ''}
                                        onChange={(e) => handleMonthChange(month.key, Number(e.target.value))}
                                        placeholder="0"
                                        className="w-full rounded border-slate-300 border pl-6 pr-2 py-1.5 text-sm focus:ring-2 focus:ring-green-500 focus:border-green-500"
                                    />
                                </div>
                            </div>
                        );
                    })}
                </div>
            )}

            {/* Table View */}
            {viewMode === 'table' && (
                <div className="bg-white rounded-lg border border-slate-200 overflow-hidden">
                    <table className="w-full">
                        <thead className="bg-green-100 border-b border-green-200">
                            <tr>
                                <th className="px-3 py-2 text-left text-xs font-semibold text-green-800">Month</th>
                                <th className="px-3 py-2 text-right text-xs font-semibold text-green-800">Income (R)</th>
                                <th className="px-3 py-2 text-right text-xs font-semibold text-green-800">Running Total</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-slate-100">
                            {TAX_YEAR_MONTHS.map((month, index) => {
                                const isCurrentMonth = month.key === currentMonth;
                                const runningTotal = TAX_YEAR_MONTHS
                                    .slice(0, index + 1)
                                    .reduce((sum, m) => sum + (monthlyIncome[m.key] || 0), 0);

                                return (
                                    <tr key={month.key} className={isCurrentMonth ? 'bg-green-50' : ''}>
                                        <td className="px-3 py-2 text-sm font-medium text-slate-700">
                                            {month.label}
                                            {isCurrentMonth && <span className="ml-2 text-[10px] bg-green-500 text-white px-1.5 py-0.5 rounded">Now</span>}
                                        </td>
                                        <td className="px-3 py-2 text-right">
                                            <div className="relative inline-block min-w-[120px]">
                                                <span className="absolute left-2 top-1/2 -translate-y-1/2 text-slate-400 text-xs">R</span>
                                                <input
                                                    type="number"
                                                    value={monthlyIncome[month.key] || ''}
                                                    onChange={(e) => handleMonthChange(month.key, Number(e.target.value))}
                                                    placeholder="0"
                                                    className="w-full rounded border-slate-300 border pl-6 pr-2 py-1 text-sm text-right"
                                                />
                                            </div>
                                        </td>
                                        <td className="px-3 py-2 text-right text-sm font-semibold text-slate-700">
                                            {formatCurrency(runningTotal)}
                                        </td>
                                    </tr>
                                );
                            })}
                        </tbody>
                        <tfoot className="bg-green-100 border-t-2 border-green-300">
                            <tr>
                                <td className="px-3 py-2 text-sm font-bold text-green-900">Total</td>
                                <td className="px-3 py-2 text-right text-sm font-bold text-green-900">{formatCurrency(annualTotal)}</td>
                                <td></td>
                            </tr>
                        </tfoot>
                    </table>
                </div>
            )}

            <div className="mt-4 bg-blue-50 border border-blue-200 rounded-lg p-3">
                <p className="text-xs text-blue-800 font-semibold mb-1">💡 Pro Tip</p>
                <p className="text-xs text-blue-700">
                    Update your income each month as you earn it. The calculator uses your annual total to estimate tax.
                    Fill in projected amounts for future months to see year-end estimates.
                </p>
            </div>
        </div>
    );
}

export { type MonthlyIncome };

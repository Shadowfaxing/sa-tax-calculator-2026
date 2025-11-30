import React, { useState, useEffect } from 'react';

interface HomeOfficeData {
    officeArea: number;
    totalHomeArea: number;
    monthlyRent: number;
    monthlyRates: number;
    monthlyElectricity: number;
    monthlyWater: number;
    monthlyInternet: number;
    monthlyInsurance: number;
    monthlyMaintenance: number;
}

interface HomeOfficeCalculatorProps {
    data: HomeOfficeData;
    onChange: (data: HomeOfficeData) => void;
    onDeductionChange: (annualDeduction: number) => void;
}

export default function HomeOfficeCalculator({ data, onChange, onDeductionChange }: HomeOfficeCalculatorProps) {
    const [showDetails, setShowDetails] = useState(false);

    const percentage = data.totalHomeArea > 0
        ? (data.officeArea / data.totalHomeArea) * 100
        : 0;

    const monthlyTotal =
        data.monthlyRent +
        data.monthlyRates +
        data.monthlyElectricity +
        data.monthlyWater +
        data.monthlyInternet +
        data.monthlyInsurance +
        data.monthlyMaintenance;

    const monthlyDeduction = monthlyTotal * (percentage / 100);
    const annualDeduction = monthlyDeduction * 12;

    useEffect(() => {
        onDeductionChange(annualDeduction);
    }, [annualDeduction, onDeductionChange]);

    const handleFieldChange = (field: keyof HomeOfficeData, value: number) => {
        onChange({ ...data, [field]: value });
    };

    const formatCurrency = (value: number) => {
        return new Intl.NumberFormat('en-ZA', {
            style: 'currency',
            currency: 'ZAR',
            minimumFractionDigits: 0,
            maximumFractionDigits: 0,
        }).format(value);
    };

    return (
        <div className="bg-gradient-to-br from-orange-50 to-yellow-50 rounded-xl border border-orange-200 p-5 shadow-sm">
            <div className="flex items-start justify-between mb-4">
                <div className="flex items-center gap-2">
                    <div className="w-10 h-10 bg-orange-600 rounded-lg flex items-center justify-center">
                        <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2">
                            <rect x="3" y="3" width="18" height="18" rx="2" />
                            <path d="M9 3v18" />
                        </svg>
                    </div>
                    <div>
                        <h4 className="text-base font-semibold text-slate-800">🏠 Home Office Calculator</h4>
                        <p className="text-xs text-slate-600">SARS-compliant pro-rata deduction</p>
                    </div>
                </div>
                <button
                    onClick={() => setShowDetails(!showDetails)}
                    className="text-xs text-orange-600 hover:text-orange-800 font-medium underline"
                >
                    {showDetails ? 'Hide' : 'Show'} Details
                </button>
            </div>

            {/* Floor Space Calculation */}
            <div className="bg-white rounded-lg p-4 mb-4">
                <h5 className="text-sm font-semibold text-slate-700 mb-3">Step 1: Floor Space</h5>
                <div className="grid grid-cols-2 gap-3 mb-3">
                    <div>
                        <label className="block text-xs font-medium text-slate-600 mb-1">
                            Office Area (m²)
                        </label>
                        <input
                            type="number"
                            value={data.officeArea || ''}
                            onChange={(e) => handleFieldChange('officeArea', Number(e.target.value))}
                            placeholder="e.g. 15"
                            className="w-full rounded border-slate-300 border px-2 py-1.5 text-sm"
                        />
                    </div>
                    <div>
                        <label className="block text-xs font-medium text-slate-600 mb-1">
                            Total Home Area (m²)
                        </label>
                        <input
                            type="number"
                            value={data.totalHomeArea || ''}
                            onChange={(e) => handleFieldChange('totalHomeArea', Number(e.target.value))}
                            placeholder="e.g. 150"
                            className="w-full rounded border-slate-300 border px-2 py-1.5 text-sm"
                        />
                    </div>
                </div>

                {percentage > 0 && (
                    <div className="bg-orange-100 rounded-lg p-3 border border-orange-300">
                        <p className="text-sm font-semibold text-orange-900">
                            Your office is <span className="text-2xl">{percentage.toFixed(1)}%</span> of your home
                        </p>
                        <p className="text-xs text-orange-700 mt-1">
                            You can claim {percentage.toFixed(1)}% of qualifying household expenses
                        </p>
                    </div>
                )}
            </div>

            {/* Monthly Expenses */}
            {showDetails && percentage > 0 && (
                <div className="bg-white rounded-lg p-4 mb-4">
                    <h5 className="text-sm font-semibold text-slate-700 mb-3">Step 2: Monthly Household Expenses</h5>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                        <div>
                            <label className="block text-xs font-medium text-slate-600 mb-1">Rent / Bond (R)</label>
                            <input
                                type="number"
                                value={data.monthlyRent || ''}
                                onChange={(e) => handleFieldChange('monthlyRent', Number(e.target.value))}
                                placeholder="0"
                                className="w-full rounded border-slate-300 border px-2 py-1.5 text-sm"
                            />
                        </div>
                        <div>
                            <label className="block text-xs font-medium text-slate-600 mb-1">Rates & Taxes (R)</label>
                            <input
                                type="number"
                                value={data.monthlyRates || ''}
                                onChange={(e) => handleFieldChange('monthlyRates', Number(e.target.value))}
                                placeholder="0"
                                className="w-full rounded border-slate-300 border px-2 py-1.5 text-sm"
                            />
                        </div>
                        <div>
                            <label className="block text-xs font-medium text-slate-600 mb-1">Electricity (R)</label>
                            <input
                                type="number"
                                value={data.monthlyElectricity || ''}
                                onChange={(e) => handleFieldChange('monthlyElectricity', Number(e.target.value))}
                                placeholder="0"
                                className="w-full rounded border-slate-300 border px-2 py-1.5 text-sm"
                            />
                        </div>
                        <div>
                            <label className="block text-xs font-medium text-slate-600 mb-1">Water (R)</label>
                            <input
                                type="number"
                                value={data.monthlyWater || ''}
                                onChange={(e) => handleFieldChange('monthlyWater', Number(e.target.value))}
                                placeholder="0"
                                className="w-full rounded border-slate-300 border px-2 py-1.5 text-sm"
                            />
                        </div>
                        <div>
                            <label className="block text-xs font-medium text-slate-600 mb-1">Internet & Wifi (R)</label>
                            <input
                                type="number"
                                value={data.monthlyInternet || ''}
                                onChange={(e) => handleFieldChange('monthlyInternet', Number(e.target.value))}
                                placeholder="0"
                                className="w-full rounded border-slate-300 border px-2 py-1.5 text-sm"
                            />
                        </div>
                        <div>
                            <label className="block text-xs font-medium text-slate-600 mb-1">Insurance (R)</label>
                            <input
                                type="number"
                                value={data.monthlyInsurance || ''}
                                onChange={(e) => handleFieldChange('monthlyInsurance', Number(e.target.value))}
                                placeholder="0"
                                className="w-full rounded border-slate-300 border px-2 py-1.5 text-sm"
                            />
                        </div>
                        <div className="md:col-span-2">
                            <label className="block text-xs font-medium text-slate-600 mb-1">Maintenance & Repairs (R)</label>
                            <input
                                type="number"
                                value={data.monthlyMaintenance || ''}
                                onChange={(e) => handleFieldChange('monthlyMaintenance', Number(e.target.value))}
                                placeholder="0"
                                className="w-full rounded border-slate-300 border px-2 py-1.5 text-sm"
                            />
                        </div>
                    </div>
                </div>
            )}

            {/* Calculation Summary */}
            {percentage > 0 && (
                <div className="bg-white rounded-lg p-4 border-2 border-green-300">
                    <h5 className="text-sm font-semibold text-green-800 mb-3">💰 Your Deduction</h5>
                    <div className="grid grid-cols-2 gap-4">
                        <div>
                            <p className="text-xs text-slate-500">Monthly Total Expenses</p>
                            <p className="text-lg font-bold text-slate-800">{formatCurrency(monthlyTotal)}</p>
                        </div>
                        <div>
                            <p className="text-xs text-slate-500">Your {percentage.toFixed(1)}% Share</p>
                            <p className="text-lg font-bold text-slate-800">{formatCurrency(monthlyDeduction)}</p>
                        </div>
                    </div>
                    <div className="mt-3 pt-3 border-t border-green-200">
                        <p className="text-xs text-green-700 mb-1">Annual Home Office Deduction</p>
                        <p className="text-2xl font-bold text-green-800">{formatCurrency(annualDeduction)}</p>
                    </div>
                </div>
            )}

            {percentage === 0 && (
                <div className="bg-blue-50 border border-blue-200 rounded-lg p-3 text-xs text-blue-700">
                    ℹ️ Enter your office and home area above to calculate your deduction.
                </div>
            )}

            <div className="mt-4 bg-yellow-50 border border-yellow-200 rounded-lg p-3">
                <p className="text-xs text-yellow-800 font-semibold mb-1">⚠️ SARS Requirements</p>
                <ul className="text-xs text-yellow-700 space-y-1 list-disc pl-4">
                    <li>Room must be used <strong>exclusively</strong> for work (not also a guest room)</li>
                    <li>Must be <strong>specially equipped</strong> with work tools/equipment</li>
                    <li>Keep floor plans, photos, utility bills, and lease/bond statements</li>
                </ul>
            </div>
        </div>
    );
}

export { type HomeOfficeData };

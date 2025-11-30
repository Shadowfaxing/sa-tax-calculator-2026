import React, { useState } from 'react';
import { TaxInputs, calculateTax } from '../utils/saTax2026';

interface TaxOptimizerProps {
    inputs: TaxInputs;
    currentTax: number;
    onApplyOptimization: (field: keyof TaxInputs, value: number) => void;
}

export default function TaxOptimizer({ inputs, currentTax, onApplyOptimization }: TaxOptimizerProps) {
    const [raContribution, setRaContribution] = useState(inputs.retirement_contribution_percent);

    const factor = inputs.period === 'monthly' ? 12 : 1;
    const annualIncome = inputs.gross_income * factor;
    const maxRaPercent = 27.5;
    const maxRaCap = 350000;

    // Calculate what-if scenario
    const whatIfInputs = { ...inputs, retirement_contribution_percent: raContribution };
    const whatIfResult = calculateTax(whatIfInputs);
    const taxSavings = currentTax - whatIfResult.net_tax_annual;
    const currentRAContribution = (inputs.retirement_contribution_percent / 100) * annualIncome;
    const proposedRAContribution = (raContribution / 100) * annualIncome;
    const additionalContribution = proposedRAContribution - currentRAContribution;

    const formatCurrency = (value: number) => {
        return new Intl.NumberFormat('en-ZA', {
            style: 'currency',
            currency: 'ZAR',
            minimumFractionDigits: 0,
            maximumFractionDigits: 0,
        }).format(value);
    };

    const handleApply = () => {
        onApplyOptimization('retirement_contribution_percent', raContribution);
        alert('✅ RA contribution updated!');
    };

    return (
        <div className="bg-gradient-to-br from-blue-50 to-purple-50 rounded-xl border border-blue-200 p-6 shadow-sm">
            <div className="flex items-center gap-2 mb-4">
                <div className="w-10 h-10 bg-blue-600 rounded-lg flex items-center justify-center">
                    <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2">
                        <path d="M12 2v20M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6" />
                    </svg>
                </div>
                <div>
                    <h3 className="text-lg font-bold text-slate-800">Tax Optimizer</h3>
                    <p className="text-xs text-slate-600">See how much you can save by increasing your RA</p>
                </div>
            </div>

            <div className="bg-white rounded-lg p-4 mb-4">
                <div className="flex justify-between items-center mb-2">
                    <label className="text-sm font-medium text-slate-700">
                        Retirement Annuity Contribution
                    </label>
                    <span className="text-2xl font-bold text-blue-600">{raContribution.toFixed(1)}%</span>
                </div>

                <input
                    type="range"
                    min="0"
                    max={maxRaPercent}
                    step="0.5"
                    value={raContribution}
                    onChange={(e) => setRaContribution(Number(e.target.value))}
                    className="w-full h-2 bg-blue-200 rounded-lg appearance-none cursor-pointer accent-blue-600"
                />

                <div className="flex justify-between text-xs text-slate-500 mt-1">
                    <span>0%</span>
                    <span>27.5% (Max)</span>
                </div>
            </div>

            {additionalContribution > 0 && (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-3 mb-4">
                    <div className="bg-white rounded-lg p-3 border border-slate-200">
                        <p className="text-xs text-slate-500 mb-1">Additional Contribution</p>
                        <p className="text-lg font-bold text-slate-800">{formatCurrency(additionalContribution)}</p>
                        <p className="text-[10px] text-slate-400">
                            {inputs.period === 'monthly' ? formatCurrency(additionalContribution / 12) + '/month' : '/year'}
                        </p>
                    </div>

                    <div className="bg-green-50 rounded-lg p-3 border border-green-200">
                        <p className="text-xs text-green-700 mb-1">💰 You'll Save</p>
                        <p className="text-lg font-bold text-green-800">{formatCurrency(taxSavings)}</p>
                        <p className="text-[10px] text-green-600">
                            in tax per year
                        </p>
                    </div>
                </div>
            )}

            {taxSavings > 0 && (
                <div className="bg-blue-600 text-white rounded-lg p-3 mb-3">
                    <p className="text-sm font-semibold mb-1">
                        💡 Smart Move!
                    </p>
                    <p className="text-xs">
                        By contributing {formatCurrency(additionalContribution)} more to your RA, you'll save{' '}
                        <strong>{formatCurrency(taxSavings)}</strong> in tax. That's a{' '}
                        <strong>{((taxSavings / additionalContribution) * 100).toFixed(0)}%</strong> instant return!
                    </p>
                </div>
            )}

            {raContribution !== inputs.retirement_contribution_percent && (
                <button
                    onClick={handleApply}
                    className="w-full bg-blue-600 text-white rounded-lg py-2.5 font-semibold hover:bg-blue-700 transition-colors"
                >
                    Apply {raContribution.toFixed(1)}% RA Contribution
                </button>
            )}

            {proposedRAContribution > maxRaCap && (
                <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-3 mt-3">
                    <p className="text-xs text-yellow-800">
                        ⚠️ Your contribution ({formatCurrency(proposedRAContribution)}) exceeds the R350,000 annual cap.
                        Only R350,000 will be tax-deductible.
                    </p>
                </div>
            )}
        </div>
    );
}


import React from 'react';
import { TaxInputs, ExpenseItem, Subscription, HomeOfficeData, MonthlyIncome } from '../utils/saTax2026';
import ExpenseManager from './ExpenseManager';
import SubscriptionManager from './SubscriptionManager';
import HomeOfficeCalculator from './HomeOfficeCalculator';
import MonthlyIncomeTracker from './MonthlyIncomeTracker';

interface InputsCardProps {
    inputs: TaxInputs;
    onChange: (field: keyof TaxInputs, value: any) => void;
}

export default function InputsCard({ inputs, onChange }: InputsCardProps) {
    const handleChange = (field: keyof TaxInputs, value: any) => {
        onChange(field, value);
    };

    return (
        <div className="bg-white rounded-2xl shadow-sm border border-slate-200 p-6 md:p-8">
            <h3 className="text-2xl font-bold text-slate-800 mb-6 border-b border-slate-100 pb-4">
                Inputs
            </h3>

            <div className="space-y-6">
                {/* Income Period */}
                <div>
                    <label htmlFor="period" className="block text-sm font-medium text-slate-700 mb-1">
                        Income period
                    </label>
                    <select
                        id="period"
                        value={inputs.period}
                        onChange={(e) => handleChange('period', e.target.value)}
                        className="w-full rounded-lg border-slate-300 border px-3 py-2 text-slate-700 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition-all"
                    >
                        <option value="monthly">Monthly</option>
                        <option value="annual">Annual</option>
                    </select>
                </div>

                {/* Gross Income */}
                <div>
                    <label htmlFor="gross_income" className="block text-sm font-medium text-slate-700 mb-1">
                        Gross income (R)
                    </label>
                    <input
                        type="number"
                        id="gross_income"
                        value={inputs.gross_income}
                        onChange={(e) => handleChange('gross_income', Number(e.target.value))}
                        placeholder="e.g. 50 000"
                        className="w-full rounded-lg border-slate-300 border px-3 py-2 text-slate-700 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition-all"
                    />
                    <p className="text-xs text-slate-500 mt-1">Salary before tax for the selected period.</p>
                </div>

                {/* Retirement Contribution */}
                <div>
                    <label htmlFor="retirement_contribution_percent" className="block text-sm font-medium text-slate-700 mb-1">
                        Retirement contribution (%)
                    </label>
                    <input
                        type="number"
                        id="retirement_contribution_percent"
                        value={inputs.retirement_contribution_percent}
                        onChange={(e) => handleChange('retirement_contribution_percent', Number(e.target.value))}
                        min={0}
                        max={27.5}
                        step={0.1}
                        className="w-full rounded-lg border-slate-300 border px-3 py-2 text-slate-700 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition-all"
                    />
                    <p className="text-xs text-slate-500 mt-1">
                        % of gross income contributed to pension/provident/RA (capped at 27.5%).
                    </p>
                </div>

                {/* Other Deductions */}
                <div>
                    <label htmlFor="other_deductions" className="block text-sm font-medium text-slate-700 mb-1">
                        Other deductible expenses (R)
                    </label>
                    <input
                        type="number"
                        id="other_deductions"
                        value={inputs.other_deductions}
                        onChange={(e) => handleChange('other_deductions', Number(e.target.value))}
                        className="w-full rounded-lg border-slate-300 border px-3 py-2 text-slate-700 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition-all"
                    />
                    <p className="text-xs text-slate-500 mt-1">
                        Allowable deductions per period (e.g. donations).
                    </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {/* Age */}
                    <div>
                        <label htmlFor="age" className="block text-sm font-medium text-slate-700 mb-1">
                            Age
                        </label>
                        <input
                            type="number"
                            id="age"
                            value={inputs.age}
                            onChange={(e) => handleChange('age', Number(e.target.value))}
                            min={0}
                            max={120}
                            className="w-full rounded-lg border-slate-300 border px-3 py-2 text-slate-700 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition-all"
                        />
                    </div>

                    {/* Months Covered */}
                    <div>
                        <label htmlFor="months_covered_medical" className="block text-sm font-medium text-slate-700 mb-1">
                            Months on medical aid
                        </label>
                        <input
                            type="number"
                            id="months_covered_medical"
                            value={inputs.months_covered_medical}
                            onChange={(e) => handleChange('months_covered_medical', Number(e.target.value))}
                            min={0}
                            max={12}
                            className="w-full rounded-lg border-slate-300 border px-3 py-2 text-slate-700 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition-all"
                        />
                    </div>
                </div>

                {/* Dependants */}
                <div>
                    <label htmlFor="dependants_on_scheme" className="block text-sm font-medium text-slate-700 mb-1">
                        Dependants on medical scheme
                    </label>
                    <input
                        type="number"
                        id="dependants_on_scheme"
                        value={inputs.dependants_on_scheme}
                        onChange={(e) => handleChange('dependants_on_scheme', Number(e.target.value))}
                        min={0}
                        className="w-full rounded-lg border-slate-300 border px-3 py-2 text-slate-700 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition-all"
                    />
                    <p className="text-xs text-slate-500 mt-1">Excluding main member.</p>
                </div>

                {/* Medical Contributions */}
                <div>
                    <label htmlFor="medical_contributions_annual" className="block text-sm font-medium text-slate-700 mb-1">
                        Medical scheme contributions (Annual R)
                    </label>
                    <input
                        type="number"
                        id="medical_contributions_annual"
                        value={inputs.medical_contributions_annual}
                        onChange={(e) => handleChange('medical_contributions_annual', Number(e.target.value))}
                        className="w-full rounded-lg border-slate-300 border px-3 py-2 text-slate-700 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition-all"
                    />
                </div>

                {/* Out of Pocket */}
                <div>
                    <label htmlFor="qualifying_medical_out_of_pocket" className="block text-sm font-medium text-slate-700 mb-1">
                        Qualifying out-of-pocket expenses (Annual R)
                    </label>
                    <input
                        type="number"
                        id="qualifying_medical_out_of_pocket"
                        value={inputs.qualifying_medical_out_of_pocket}
                        onChange={(e) => handleChange('qualifying_medical_out_of_pocket', Number(e.target.value))}
                        className="w-full rounded-lg border-slate-300 border px-3 py-2 text-slate-700 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition-all"
                    />
                </div>

                {/* Disability Checkbox */}
                <div className="flex items-start">
                    <div className="flex items-center h-5">
                        <input
                            id="has_disability_or_65_plus"
                            type="checkbox"
                            checked={inputs.has_disability_or_65_plus}
                            onChange={(e) => handleChange('has_disability_or_65_plus', e.target.checked)}
                            className="w-4 h-4 text-blue-600 bg-gray-100 border-gray-300 rounded focus:ring-blue-500"
                        />
                    </div>
                    <div className="ml-3 text-sm">
                        <label htmlFor="has_disability_or_65_plus" className="font-medium text-slate-700">
                            Disability in household
                        </label>
                        <p className="text-slate-500">Tick if you, spouse or child has a disability.</p>
                    </div>
                </div>

                {/* Freelance / Business Section */}
                <div className="border-t border-slate-100 pt-6 mt-2">
                    <h4 className="text-lg font-semibold text-slate-800 mb-4 flex items-center gap-2">
                        Freelance / Business Income
                        <span className="text-xs font-normal bg-yellow-100 text-yellow-800 px-2 py-0.5 rounded-full">Optional</span>
                    </h4>

                    <div className="space-y-4">
                        <div>
                            <MonthlyIncomeTracker
                                monthlyIncome={inputs.monthly_income || {}}
                                onChange={(newIncome) => handleChange('monthly_income', newIncome)}
                                onAnnualTotalChange={(total) => {
                                    // Update the main business_income field for calculations
                                    // If period is monthly, we must divide by 12 so that when calculateTax multiplies by 12, it matches.
                                    const adjusted = inputs.period === 'monthly' ? total / 12 : total;
                                    handleChange('business_income', adjusted);
                                }}
                            />
                        </div>



                        {inputs.business_income > 0 && (
                            <div className="space-y-4">
                                <h5 className="text-sm font-semibold text-slate-700 uppercase tracking-wider">
                                    Deductible Business Expenses
                                </h5>

                                <ExpenseManager
                                    items={inputs.expense_items || []}
                                    onItemsChange={(newItems) => {
                                        // 1. Update the list
                                        // 2. Recalculate totals for the calculation logic
                                        const newExpenses = {
                                            home_office: 0,
                                            travel: 0,
                                            phone_data: 0,
                                            equipment: 0,
                                            other: 0
                                        };

                                        newItems.forEach(item => {
                                            if (newExpenses[item.category] !== undefined) {
                                                newExpenses[item.category] += item.amount;
                                            }
                                        });

                                        // We need to update both the list and the aggregate totals
                                        // Since InputsCard only has one onChange, we might need to do two updates or 
                                        // better yet, the parent should handle this logic? 
                                        // Actually, InputsCard just calls onChange(field, value).
                                        // We can call it twice or pass a full object update if supported.
                                        // But our onChange signature is (field, value).
                                        // Let's assume we can update 'expense_items' AND 'business_expenses'.
                                        // But React state updates might batch or overwrite if not careful.
                                        // Ideally, we should update the whole 'inputs' object, but the prop is `onChange(field, value)`.

                                        // Workaround: We'll update 'expense_items' first. 
                                        // Then we'll update 'business_expenses'.
                                        // Ideally, the parent `handleInputChange` should be smart enough or we change the interface.
                                        // Let's change the interface of InputsCard to allow bulk updates?
                                        // Or just call onChange for 'expense_items' and let the parent effect handle the aggregation?
                                        // No, parent doesn't have an effect for that.
                                        // Let's just call onChange twice. React batching usually handles this in event handlers.

                                        onChange('expense_items', newItems);
                                        onChange('business_expenses', newExpenses);
                                    }}
                                />

                                <SubscriptionManager
                                    subscriptions={inputs.subscriptions || []}
                                    onSubscriptionsChange={(newSubs) => {
                                        onChange('subscriptions', newSubs);
                                    }}
                                />

                                <HomeOfficeCalculator
                                    data={inputs.home_office_data}
                                    onChange={(newData) => {
                                        onChange('home_office_data', newData);
                                    }}
                                    onDeductionChange={(annualDeduction) => {
                                        // Update the home_office business expense with the calculated deduction
                                        const newExpenses = {
                                            ...inputs.business_expenses,
                                            home_office: annualDeduction
                                        };
                                        onChange('business_expenses', newExpenses);
                                    }}
                                />
                            </div>
                        )}
                    </div>
                </div>
            </div>
        </div>
    );
}

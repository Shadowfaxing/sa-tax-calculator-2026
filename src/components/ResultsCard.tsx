
import React from 'react';
import { TaxResult } from '../utils/saTax2026';

interface ResultsCardProps {
    result: TaxResult;
    period: 'monthly' | 'annual';
}

export default function ResultsCard({ result, period }: ResultsCardProps) {
    const formatCurrency = (value: number) => {
        return new Intl.NumberFormat('en-ZA', {
            style: 'currency',
            currency: 'ZAR',
            minimumFractionDigits: 2,
            maximumFractionDigits: 2,
        }).format(value);
    };

    const formatPercent = (value: number) => {
        return new Intl.NumberFormat('en-ZA', {
            style: 'percent',
            minimumFractionDigits: 1,
            maximumFractionDigits: 2,
        }).format(value / 100);
    };

    return (
        <div className="bg-white rounded-2xl shadow-sm border border-slate-200 p-6 md:p-8 sticky top-8">
            <div className="flex justify-between items-center mb-6 border-b border-slate-100 pb-4">
                <h3 className="text-2xl font-bold text-slate-800">
                    Results
                </h3>
                <button
                    onClick={() => window.print()}
                    className="no-print flex items-center gap-2 text-sm font-medium text-blue-600 hover:text-blue-700 bg-blue-50 hover:bg-blue-100 px-3 py-1.5 rounded-lg transition-colors"
                >
                    <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                        <path d="M6 9V2h12v7" />
                        <path d="M6 18H4a2 2 0 0 1-2-2v-5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2h-2" />
                        <path d="M6 14h12v8H6z" />
                    </svg>
                    Print / Save PDF
                </button>
            </div>

            <div className="space-y-4">
                <ResultRow
                    label="Annual Taxable Income"
                    value={formatCurrency(result.annual_taxable_income)}
                />
                <ResultRow
                    label="Annual Gross Tax"
                    value={formatCurrency(result.annual_gross_tax)}
                />

                {/* Business Summary Section */}
                {result.business_profit > 0 && (
                    <div className="border-t border-slate-100 my-4 pt-4">
                        <h4 className="text-sm font-semibold text-slate-500 uppercase tracking-wider mb-3">
                            Business Summary
                        </h4>
                        <ResultRow
                            label="Business Revenue"
                            value={formatCurrency(result.business_profit + result.total_business_expenses)}
                        />
                        <ResultRow
                            label="Deductible Expenses"
                            value={formatCurrency(result.total_business_expenses)}
                            isCredit
                        />
                        <ResultRow
                            label="Net Business Profit"
                            value={formatCurrency(result.business_profit)}
                            highlight
                        />
                    </div>
                )}

                <div className="border-t border-slate-100 my-4 pt-4">
                    <h4 className="text-sm font-semibold text-slate-500 uppercase tracking-wider mb-3">
                        Credits & Rebates
                    </h4>
                    <ResultRow
                        label="Age-based Rebates"
                        value={formatCurrency(result.age_based_rebates)}
                        isCredit
                    />
                    <ResultRow
                        label="Medical Scheme Tax Credit"
                        value={formatCurrency(result.medical_scheme_fees_tax_credit)}
                        isCredit
                    />
                    <ResultRow
                        label="Add. Medical Tax Credit"
                        value={formatCurrency(result.additional_medical_expenses_tax_credit)}
                        isCredit
                    />
                </div>

                <div className="bg-slate-50 rounded-xl p-4 border border-slate-200 mt-6">
                    <ResultRow
                        label="Net Tax Payable (Annual)"
                        value={formatCurrency(result.net_tax_annual)}
                        highlight
                    />
                    <ResultRow
                        label={`Net Tax Payable (${period === 'monthly' ? 'Monthly' : 'Annual'})`}
                        value={formatCurrency(result.net_tax_per_period)}
                        highlight
                    />
                    <ResultRow
                        label="Effective Tax Rate"
                        value={formatPercent(result.effective_tax_rate)}
                        highlight
                    />
                </div>

                {/* Provisional Tax Section */}
                {result.is_provisional_taxpayer && (
                    <div className="bg-blue-50 rounded-xl p-4 border border-blue-100 mt-6">
                        <h4 className="text-sm font-bold text-blue-800 uppercase tracking-wider mb-3 flex items-center gap-2">
                            Provisional Tax Estimates
                            <span className="text-[10px] bg-blue-200 text-blue-800 px-2 py-0.5 rounded-full font-normal">
                                Freelancer / Business
                            </span>
                        </h4>
                        <p className="text-xs text-blue-600 mb-4">
                            Since you earn significant non-salary income, you likely need to pay provisional tax.
                            These are estimates of the lump sums due.
                        </p>
                        <ResultRow
                            label="1st Payment (Due 31 Aug)"
                            value={formatCurrency(result.provisional_tax_1st)}
                            highlight
                        />
                        <ResultRow
                            label="2nd Payment (Due 28 Feb)"
                            value={formatCurrency(result.provisional_tax_2nd)}
                            highlight
                        />
                        <p className="text-[10px] text-blue-500 mt-2 italic">
                            * Estimates assume no PAYE is deducted. If you pay PAYE on a salary, subtract it from these totals.
                        </p>
                    </div>
                )}

                {result.net_tax_annual === 0 && (
                    <div className="bg-green-50 text-green-800 text-sm p-3 rounded-lg border border-green-100 mt-4">
                        Based on your inputs, your tax liability is fully offset by rebates/credits.
                    </div>
                )}

                <div className="text-xs text-slate-400 mt-4 pt-4 border-t border-slate-100">
                    Tax Threshold for your age: {formatCurrency(result.age_threshold)}
                </div>
            </div>
        </div>
    );
}

function ResultRow({ label, value, isCredit = false, highlight = false }: { label: string, value: string, isCredit?: boolean, highlight?: boolean }) {
    return (
        <div className={`flex justify-between items-center ${highlight ? 'font-bold text-slate-900 py-1' : 'text-slate-700'}`}>
            <span className={isCredit ? 'text-slate-500' : ''}>{label}</span>
            <span className={isCredit ? 'text-green-600' : ''}>
                {isCredit ? '-' : ''} {value}
            </span>
        </div>
    );
}

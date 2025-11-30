import React from 'react';
import { TaxInputs, TaxResult } from '../utils/saTax2026';

interface InsightsPanelProps {
    inputs: TaxInputs;
    result: TaxResult;
}

export default function InsightsPanel({ inputs, result }: InsightsPanelProps) {
    const insights: { type: 'opportunity' | 'warning' | 'info'; message: string }[] = [];

    const factor = inputs.period === 'monthly' ? 12 : 1;
    const annualSalary = inputs.gross_income * factor;
    const maxRAContribution = Math.min(annualSalary * 0.275, 350000);
    const currentRAContribution = (inputs.retirement_contribution_percent / 100) * annualSalary;
    const raGap = maxRAContribution - currentRAContribution;

    // RA Optimization
    if (raGap > 1000 && inputs.retirement_contribution_percent < 27.5) {
        const potentialSaving = raGap * 0.31; // Assuming 31% bracket (conservative)
        insights.push({
            type: 'opportunity',
            message: `💰 You could contribute R${raGap.toFixed(0)} more to your RA and save ~R${potentialSaving.toFixed(0)} in tax.`,
        });
    }

    // Home Office Not Claimed
    if (inputs.business_income > 0 && inputs.business_expenses.home_office === 0) {
        insights.push({
            type: 'opportunity',
            message: `🏠 Working from home? You might be able to claim a portion of rent, rates, and electricity as home office expenses.`,
        });
    }

    // Low Expense Ratio
    if (inputs.business_income > 0) {
        const expenseRatio = (result.total_business_expenses / (inputs.business_income * factor)) * 100;
        if (expenseRatio < 15) {
            insights.push({
                type: 'opportunity',
                message: `📊 Your expenses are only ${expenseRatio.toFixed(0)}% of revenue. Are you tracking ALL deductible costs (travel, software, equipment)?`,
            });
        }
    }

    // Provisional Tax Reminder
    if (result.is_provisional_taxpayer) {
        insights.push({
            type: 'warning',
            message: `⏰ As a provisional taxpayer, you need to pay R${result.provisional_tax_1st.toFixed(0)} by 31 Aug and R${result.provisional_tax_2nd.toFixed(0)} by 28 Feb.`,
        });
    }

    // Medical Aid Optimization
    if (inputs.months_covered_medical === 0 && annualSalary > 150000) {
        insights.push({
            type: 'info',
            message: `🏥 Medical aid contributions give you tax credits. Consider joining a scheme to reduce your tax.`,
        });
    }

    // No Subscriptions Tracked
    if (inputs.business_income > 0 && (!inputs.subscriptions || inputs.subscriptions.length === 0)) {
        insights.push({
            type: 'opportunity',
            message: `💻 Don't forget to add recurring subscriptions (Adobe, ChatGPT, hosting) to your deductions below!`,
        });
    }

    // Good News
    if (result.net_tax_annual === 0) {
        insights.push({
            type: 'info',
            message: `🎉 Great news! Your rebates and credits cover your entire tax liability. You owe R0!`,
        });
    }

    if (insights.length === 0) {
        insights.push({
            type: 'info',
            message: `✅ You're maximizing your deductions well! Keep tracking all your expenses throughout the year.`,
        });
    }

    return (
        <div className="bg-white rounded-xl border border-slate-200 p-6 shadow-sm">
            <h3 className="text-lg font-bold text-slate-800 mb-4 flex items-center gap-2">
                <span className="text-2xl">💡</span>
                Opportunities & Insights
            </h3>

            <div className="space-y-3">
                {insights.map((insight, index) => (
                    <div
                        key={index}
                        className={`p-3 rounded-lg border ${insight.type === 'opportunity'
                                ? 'bg-green-50 border-green-200'
                                : insight.type === 'warning'
                                    ? 'bg-yellow-50 border-yellow-200'
                                    : 'bg-blue-50 border-blue-200'
                            }`}
                    >
                        <p
                            className={`text-sm ${insight.type === 'opportunity'
                                    ? 'text-green-800'
                                    : insight.type === 'warning'
                                        ? 'text-yellow-800'
                                        : 'text-blue-800'
                                }`}
                        >
                            {insight.message}
                        </p>
                    </div>
                ))}
            </div>

            <div className="mt-4 pt-4 border-t border-slate-100">
                <p className="text-xs text-slate-500 italic">
                    These are suggestions based on your inputs. Consult a tax practitioner for personalized advice.
                </p>
            </div>
        </div>
    );
}


import React from 'react';

export default function TaxEducation() {
    return (
        <div className="mt-12 grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="bg-white rounded-2xl shadow-sm border border-slate-200 p-6">
                <h3 className="text-lg font-bold text-slate-800 mb-4 flex items-center gap-2">
                    <span className="bg-green-100 text-green-700 p-1.5 rounded-lg">
                        <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M12 2v20M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6" /></svg>
                    </span>
                    Maximise Your Deductions
                </h3>
                <div className="space-y-4 text-sm text-slate-600">
                    <p>
                        As a freelancer or sole proprietor, you can deduct legitimate business expenses from your income before tax is calculated. This reduces your taxable income.
                    </p>
                    <ul className="list-disc pl-5 space-y-2">
                        <li><strong>Home Office:</strong> If you have a dedicated room used regularly and exclusively for trade, you can claim a % of rent, rates, electricity, and cleaning based on floor area.</li>
                        <li><strong>Travel:</strong> Keep a logbook! You can claim fuel, oil, repairs, and insurance for business kilometers traveled.</li>
                        <li><strong>Equipment:</strong> Laptops, software subscriptions, and office furniture used for business are deductible (sometimes over a few years via Wear and Tear).</li>
                        <li><strong>Phone & Data:</strong> The business portion of your airtime and internet bill is fully deductible.</li>
                    </ul>
                </div>
            </div>

            <div className="bg-white rounded-2xl shadow-sm border border-slate-200 p-6">
                <h3 className="text-lg font-bold text-slate-800 mb-4 flex items-center gap-2">
                    <span className="bg-blue-100 text-blue-700 p-1.5 rounded-lg">
                        <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="3" y="4" width="18" height="18" rx="2" ry="2" /><line x1="16" y1="2" x2="16" y2="6" /><line x1="8" y1="2" x2="8" y2="6" /><line x1="3" y1="10" x2="21" y2="10" /></svg>
                    </span>
                    Provisional Tax Explained
                </h3>
                <div className="space-y-4 text-sm text-slate-600">
                    <p>
                        If you earn income that isn't taxed by an employer (like freelance fees), you are a <strong>Provisional Taxpayer</strong>.
                    </p>
                    <div className="bg-slate-50 p-3 rounded-lg border border-slate-100">
                        <h4 className="font-semibold text-slate-800 mb-2">Important Dates</h4>
                        <ul className="space-y-2">
                            <li className="flex justify-between">
                                <span>1st Payment (Half of estimated tax)</span>
                                <span className="font-medium text-blue-600">End of August</span>
                            </li>
                            <li className="flex justify-between">
                                <span>2nd Payment (Balance of estimated tax)</span>
                                <span className="font-medium text-blue-600">End of February</span>
                            </li>
                            <li className="flex justify-between text-slate-400">
                                <span>3rd Payment (Top-up if needed)</span>
                                <span>End of September</span>
                            </li>
                        </ul>
                    </div>
                    <p className="text-xs italic">
                        Tip: Under-estimating your provisional tax can lead to penalties. It's safer to be slightly accurate or over-estimate.
                    </p>
                </div>
            </div>
        </div>
    );
}

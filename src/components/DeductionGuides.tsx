import React, { useState } from 'react';

interface DeductionGuideProps {
    title: string;
    icon: React.ReactNode;
    summary: string;
    children: React.ReactNode;
}

function DeductionGuide({ title, icon, summary, children }: DeductionGuideProps) {
    const [isExpanded, setIsExpanded] = useState(false);

    return (
        <div className="bg-white rounded-xl border border-slate-200 overflow-hidden hover:shadow-md transition-shadow">
            <button
                onClick={() => setIsExpanded(!isExpanded)}
                className="w-full p-4 flex items-start gap-3 text-left hover:bg-slate-50 transition-colors"
            >
                <div className="flex-shrink-0 w-10 h-10 bg-gradient-to-br from-blue-500 to-blue-600 rounded-lg flex items-center justify-center text-white">
                    {icon}
                </div>
                <div className="flex-1 min-w-0">
                    <h3 className="font-semibold text-slate-800 text-base mb-1">{title}</h3>
                    <p className="text-sm text-slate-600 line-clamp-2">{summary}</p>
                </div>
                <svg
                    className={`flex-shrink-0 w-5 h-5 text-slate-400 transition-transform ${isExpanded ? 'rotate-180' : ''}`}
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                >
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                </svg>
            </button>

            {isExpanded && (
                <div className="px-4 pb-4 pt-2 border-t border-slate-100 bg-slate-50">
                    {children}
                </div>
            )}
        </div>
    );
}

export default function DeductionGuides() {
    return (
        <div className="mt-12 space-y-4">
            <h2 className="text-2xl font-bold text-slate-800 mb-6">
                Complete Guide to Tax Deductions
            </h2>

            {/* Retirement Annuity */}
            <DeductionGuide
                title="Retirement Annuity (RA) Contributions"
                icon={<svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><circle cx="12" cy="12" r="10" /><path d="M12 6v6l4 2" /></svg>}
                summary="Save up to 27.5% of your income (max R350,000/year). The #1 most effective tax reduction method in SA."
            >
                <div className="space-y-4 text-sm text-slate-700">
                    <div className="bg-green-50 border border-green-200 rounded-lg p-3">
                        <p className="font-semibold text-green-800 mb-1">💰 Maximum Tax Benefit</p>
                        <p className="text-green-700">Deduct up to 27.5% of your taxable income or remuneration (whichever is higher), capped at R350,000 per year.</p>
                    </div>

                    <div>
                        <p className="font-semibold mb-2">How it works:</p>
                        <ul className="list-disc pl-5 space-y-1">
                            <li>Your contributions reduce your taxable income directly</li>
                            <li>Tax saved = Contribution × Your marginal tax rate</li>
                            <li>Example: R1,000/month contribution at 31% tax rate = R310/month tax saved</li>
                        </ul>
                    </div>

                    <div>
                        <p className="font-semibold mb-2">Important Rules:</p>
                        <ul className="list-disc pl-5 space-y-1">
                            <li>Includes all pension, provident, and RA contributions combined</li>
                            <li>Excess contributions carry forward to next year</li>
                            <li>Cannot access funds until age 55 (except in specific cases)</li>
                        </ul>
                    </div>

                    <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-3">
                        <p className="font-semibold text-yellow-800 mb-1">⚠️ Common Mistakes</p>
                        <ul className="text-yellow-700 text-xs space-y-1">
                            <li>• Not claiming employer pension contributions (they count toward your 27.5%)</li>
                            <li>• Contributing beyond the cap without realizing it won't save more tax</li>
                        </ul>
                    </div>
                </div>
            </DeductionGuide>

            {/* Travel / Vehicle */}
            <DeductionGuide
                title="Travel & Vehicle Expenses"
                icon={<svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M5 17h14v-5H5z" /><path d="M3 8l2-3h14l2 3" /><circle cx="7" cy="17" r="2" /><circle cx="17" cy="17" r="2" /></svg>}
                summary="Claim R4.76/km for business travel in 2025. A logbook is MANDATORY – no logbook = no deduction."
            >
                <div className="space-y-4 text-sm text-slate-700">
                    <div className="bg-red-50 border border-red-200 rounded-lg p-3">
                        <p className="font-semibold text-red-800 mb-1">🚨 Critical Requirement</p>
                        <p className="text-red-700">SARS now uses AI to verify logbooks. Without a compliant daily logbook, your claim WILL be rejected.</p>
                    </div>

                    <div>
                        <p className="font-semibold mb-2">Logbook Requirements (2025):</p>
                        <ul className="list-disc pl-5 space-y-1">
                            <li>Record odometer reading on 1 March and end of Feb</li>
                            <li>Daily entries with: Date, KMs, Start/End location, Business purpose</li>
                            <li>Home-to-office travel is NOT deductible</li>
                            <li>Retain for 5 years (physical or electronic)</li>
                        </ul>
                    </div>

                    <div>
                        <p className="font-semibold mb-2">Two Calculation Methods:</p>
                        <ol className="list-decimal pl-5 space-y-2">
                            <li>
                                <strong>Fixed Cost (SARS Table):</strong> Easiest. Use SARS's table based on vehicle value. No need to track fuel receipts.
                            </li>
                            <li>
                                <strong>Actual Costs:</strong> Sum of fuel, maintenance, insurance, license, financing costs. Requires ALL receipts. Pro-rate by business %.
                            </li>
                        </ol>
                    </div>

                    <div className="bg-blue-50 border border-blue-200 rounded-lg p-3">
                        <p className="font-semibold text-blue-800 mb-1">💡 Pro Tip</p>
                        <p className="text-blue-700 text-xs">Use a logbook app like "MileageWise" or "TripLog" to automate tracking via GPS. SARS accepts electronic logs from these apps.</p>
                    </div>
                </div>
            </DeductionGuide>

            {/* Home Office */}
            <DeductionGuide
                title="Home Office Expenses"
                icon={<svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><rect x="3" y="3" width="18" height="18" rx="2" /><path d="M9 3v18" /></svg>}
                summary="Deduct a portion of rent, electricity, rates if you have a dedicated workspace. SARS is very strict on this."
            >
                <div className="space-y-4 text-sm text-slate-700">
                    <div className="bg-orange-50 border border-orange-200 rounded-lg p-3">
                        <p className="font-semibold text-orange-800 mb-1">⚠️ High Audit Risk</p>
                        <p className="text-orange-700">SARS may visit your home to verify. Many claims are rejected for failing the "exclusive use" test.</p>
                    </div>

                    <div>
                        <p className="font-semibold mb-2">Strict Requirements:</p>
                        <ul className="list-disc pl-5 space-y-1">
                            <li><strong>Exclusive Use:</strong> Room used ONLY for work, not also a guest room/lounge</li>
                            <li><strong>Specially Equipped:</strong> Must have work-specific tools/equipment</li>
                            <li><strong>Regular Use:</strong> Must perform {'>'}50% of duties there (salaried employees)</li>
                            <li><strong>No Employer Office:</strong> Employer doesn't provide an office (or job requires WFH)</li>
                        </ul>
                    </div>

                    <div>
                        <p className="font-semibold mb-2">Calculation Formula:</p>
                        <div className="bg-slate-100 p-3 rounded font-mono text-xs">
                            (Office Area m² ÷ Total Home Area m²) × Total Qualifying Costs
                        </div>
                        <p className="text-xs mt-2 text-slate-600">Example: 15m² office in 150m² home = 10%. If total costs (rent, rates, electricity) = R100,000, deduct R10,000.</p>
                    </div>

                    <div>
                        <p className="font-semibold mb-2">Deductible Expenses:</p>
                        <ul className="list-disc pl-5 space-y-1 text-xs">
                            <li>Rent (pro-rata)</li>
                            <li>Rates & taxes (pro-rata)</li>
                            <li>Electricity & water (pro-rata)</li>
                            <li>Repairs to the office or home (pro-rata)</li>
                            <li>Home insurance & security (pro-rata)</li>
                            <li>Wear & tear on office furniture/equipment (100%, if used only for work)</li>
                        </ul>
                    </div>

                    <div className="bg-blue-50 border border-blue-200 rounded-lg p-3">
                        <p className="font-semibold text-blue-800 mb-1">📸 Documentation Needed</p>
                        <p className="text-blue-700 text-xs">Floor plan with measurements, photos of office, utility bills, rental/bond statements, employer letter confirming WFH arrangement.</p>
                    </div>
                </div>
            </DeductionGuide>

            {/* Donations */}
            <DeductionGuide
                title="Donations to PBOs (Section 18A)"
                icon={<svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z" /></svg>}
                summary="Deduct up to 10% of income for donations to approved charities. Requires a Section 18A certificate."
            >
                <div className="space-y-4 text-sm text-slate-700">
                    <div>
                        <p className="font-semibold mb-2">Key Rules:</p>
                        <ul className="list-disc pl-5 space-y-1">
                            <li>Deduct up to 10% of taxable income (before this deduction)</li>
                            <li>Charity must be SARS-approved under Section 18A</li>
                            <li>You MUST get a valid Section 18A certificate from the charity</li>
                            <li>Excess donations carry forward to next year</li>
                        </ul>
                    </div>

                    <div className="bg-purple-50 border border-purple-200 rounded-lg p-3">
                        <p className="font-semibold text-purple-800 mb-1">✅ Valid Section 18A Certificate Must Have</p>
                        <ul className="text-purple-700 text-xs space-y-1">
                            <li>• PBO name, address, reference number</li>
                            <li>• Your name, ID number, tax number</li>
                            <li>• Donation amount and date received</li>
                            <li>• Unique receipt number (since 2023)</li>
                        </ul>
                    </div>

                    <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-3">
                        <p className="font-semibold text-yellow-800 mb-1">⚠️ Watch Out</p>
                        <p className="text-yellow-700 text-xs">Not all charities qualify! Check if they have Section 18A approval before donating if you need the tax benefit. Regular donations to crowdfunding, friends, etc. are NOT deductible.</p>
                    </div>
                </div>
            </DeductionGuide>

            {/* Other Business Expenses */}
            <DeductionGuide
                title="Other Allowable Business Expenses"
                icon={<svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" /><path d="M14 2v6h6" /><path d="M12 18v-6" /><path d="M9 15h6" /></svg>}
                summary="Professional fees, training, software, insurance, bank charges, and more – if it's 'in pursuit of income', it's deductible."
            >
                <div className="space-y-4 text-sm text-slate-700">
                    <div>
                        <p className="font-semibold mb-2">Common Deductible Expenses:</p>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-2 text-xs">
                            <div className="bg-slate-50 p-2 rounded">
                                <strong>Professional Services:</strong>
                                <ul className="pl-3 mt-1 space-y-0.5">
                                    <li>• Accounting fees</li>
                                    <li>• Legal fees (business-related)</li>
                                    <li>• Professional body membership</li>
                                </ul>
                            </div>
                            <div className="bg-slate-50 p-2 rounded">
                                <strong>Training:</strong>
                                <ul className="pl-3 mt-1 space-y-0.5">
                                    <li>• Courses to improve skills</li>
                                    <li>• Certifications</li>
                                    <li>• Conferences (business)</li>
                                </ul>
                            </div>
                            <div className="bg-slate-50 p-2 rounded">
                                <strong>Technology:</strong>
                                <ul className="pl-3 mt-1 space-y-0.5">
                                    <li>• Software subscriptions (Adobe, etc.)</li>
                                    <li>• Web hosting & domains</li>
                                    <li>• Cloud storage</li>
                                </ul>
                            </div>
                            <div className="bg-slate-50 p-2 rounded">
                                <strong>Insurance & Banking:</strong>
                                <ul className="pl-3 mt-1 space-y-0.5">
                                    <li>• Business insurance</li>
                                    <li>• Professional indemnity</li>
                                    <li>• Bank fees (business account)</li>
                                </ul>
                            </div>
                            <div className="bg-slate-50 p-2 rounded">
                                <strong>Marketing:</strong>
                                <ul className="pl-3 mt-1 space-y-0.5">
                                    <li>• Advertising (Google/Meta ads)</li>
                                    <li>• Website development</li>
                                    <li>• Business cards & branding</li>
                                </ul>
                            </div>
                            <div className="bg-slate-50 p-2 rounded">
                                <strong>Other:</strong>
                                <ul className="pl-3 mt-1 space-y-0.5">
                                    <li>• Bad debts (unpaid invoices)</li>
                                    <li>• Interest on business loans</li>
                                    <li>• Stationery & consumables</li>
                                </ul>
                            </div>
                        </div>
                    </div>

                    <div className="bg-green-50 border border-green-200 rounded-lg p-3">
                        <p className="font-semibold text-green-800 mb-1">✅ The Golden Rule</p>
                        <p className="text-green-700 text-xs">
                            Expense must be "incurred in the production of income." If it's purely personal, it's not deductible. Mixed-use items (like a phone used for personal & business) should be apportioned based on actual business use %.
                        </p>
                    </div>

                    <div className="bg-red-50 border border-red-200 rounded-lg p-3">
                        <p className="font-semibold text-red-800 mb-1">❌ Not Deductible</p>
                        <ul className="text-red-700 text-xs space-y-1">
                            <li>• Personal grooming/clothing (unless it's a uniform or costume for work)</li>
                            <li>• Fines & penalties</li>
                            <li>• Capital expenses (buying a car) – these depreciate over time instead</li>
                        </ul>
                    </div>
                </div>
            </DeductionGuide>

            {/* Medical Expenses */}
            <DeductionGuide
                title="Medical Expenses Tax Credits (Already Calculated Above)"
                icon={<svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M22 12h-4l-3 9L9 3l-3 9H2" /></svg>}
                summary="You're already claiming these in the calculator! MTC (R364/month) + Additional Medical Tax Credits."
            >
                <div className="space-y-3 text-sm text-slate-700">
                    <p className="bg-blue-50 p-3 rounded text-blue-800 text-xs">
                        ℹ️ The calculator above already includes your Medical Scheme Fees Tax Credit (MTC) and Additional Medical Expenses Tax Credit (AMTC). No further action needed here.
                    </p>

                    <div>
                        <p className="font-semibold mb-2">Quick Recap:</p>
                        <ul className="text-xs space-y-1">
                            <li><strong>MTC:</strong> R364/month for you + first dependant, R246/month for each additional dependant</li>
                            <li><strong>AMTC:</strong> 33.3% of excess medical costs if 65+ or have disability, or 25% of excess above 7.5% of income if under 65</li>
                        </ul>
                    </div>
                </div>
            </DeductionGuide>
        </div>
    );
}

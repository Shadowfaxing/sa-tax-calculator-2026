'use client';

import React, { useState, useMemo, useEffect } from 'react';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import TaxEducation from '@/components/TaxEducation';
import DeductionGuides from '@/components/DeductionGuides';
import DataControls from '@/components/DataControls';
import TaxOptimizer from '@/components/TaxOptimizer';
import InsightsPanel from '@/components/InsightsPanel';

import InputsCard from '@/components/InputsCard';
import ResultsCard from '@/components/ResultsCard';
import { calculateTax, TaxInputs } from '@/utils/saTax2026';
import { loadFromLocalStorage, saveToLocalStorage } from '@/utils/storage';

const DEFAULT_INPUTS: TaxInputs = {
  period: 'monthly',
  gross_income: 50000,
  retirement_contribution_percent: 0,
  other_deductions: 0,
  age: 33,
  months_covered_medical: 12,
  dependants_on_scheme: 1,
  medical_contributions_annual: 0,
  qualifying_medical_out_of_pocket: 0,
  has_disability_or_65_plus: false,
  business_income: 0,
  business_expenses: {
    home_office: 0,
    travel: 0,
    phone_data: 0,
    equipment: 0,
    other: 0,
  },
  expense_items: [],
  subscriptions: [],
  home_office_data: {
    officeArea: 0,
    totalHomeArea: 0,
    monthlyRent: 0,
    monthlyRates: 0,
    monthlyElectricity: 0,
    monthlyWater: 0,
    monthlyInternet: 0,
    monthlyInsurance: 0,
    monthlyMaintenance: 0,
  },
  monthly_income: {},
};

export default function Home() {
  const [inputs, setInputs] = useState<TaxInputs>(DEFAULT_INPUTS);
  const [hasLoadedFromStorage, setHasLoadedFromStorage] = useState(false);

  // Load from localStorage on mount
  useEffect(() => {
    const saved = loadFromLocalStorage();
    if (saved) {
      setInputs(saved);
    }
    setHasLoadedFromStorage(true);
  }, []);

  // Auto-save to localStorage whenever inputs change (after initial load)
  useEffect(() => {
    if (hasLoadedFromStorage) {
      saveToLocalStorage(inputs);
    }
  }, [inputs, hasLoadedFromStorage]);

  const handleInputChange = (field: keyof TaxInputs, value: any) => {
    setInputs((prev) => ({
      ...prev,
      [field]: value,
    }));
  };

  const handleLoadData = (data: TaxInputs) => {
    setInputs(data);
  };

  const handleClearData = () => {
    setInputs(DEFAULT_INPUTS);
  };

  const result = useMemo(() => calculateTax(inputs), [inputs]);

  return (
    <div className="min-h-screen bg-slate-50 font-sans text-slate-900 py-8 px-4 sm:px-6 lg:px-8">
      <div className="max-w-6xl mx-auto">
        <Header />

        {/* Data Controls */}
        <div className="mb-6">
          <DataControls
            inputs={inputs}
            onLoad={handleLoadData}
            onClear={handleClearData}
          />
        </div>

        <main className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          <div className="lg:col-span-7 space-y-6">
            <InputsCard inputs={inputs} onChange={handleInputChange} />

            {/* Tax Optimizer */}
            <TaxOptimizer
              inputs={inputs}
              currentTax={result.net_tax_annual}
              onApplyOptimization={handleInputChange}
            />

            {/* Insights Panel */}
            <InsightsPanel inputs={inputs} result={result} />
          </div>
          <div className="lg:col-span-5">
            <ResultsCard result={result} period={inputs.period} />
          </div>
        </main>

        <DeductionGuides />
        <TaxEducation />

        <Footer />
      </div>
    </div>
  );
}

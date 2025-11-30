
export interface TaxInputs {
  period: 'monthly' | 'annual';
  gross_income: number;
  retirement_contribution_percent: number;
  other_deductions: number;
  age: number;
  months_covered_medical: number;
  dependants_on_scheme: number;
  medical_contributions_annual: number;
  qualifying_medical_out_of_pocket: number;
  has_disability_or_65_plus: boolean;
  // Freelance / Business additions
  business_income: number;
  business_expenses: {
    home_office: number;
    travel: number;
    phone_data: number;
    equipment: number;
    other: number;
  };
  expense_items: ExpenseItem[];
  subscriptions: Subscription[];
  home_office_data: HomeOfficeData;
  monthly_income: MonthlyIncome;
}

export interface MonthlyIncome {
  [month: string]: number; // Key is like "2025-03", value is income amount
}

export interface HomeOfficeData {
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

export interface Subscription {
  id: string;
  name: string;
  category: 'equipment' | 'other';
  monthlyRate: number;
  activeMonths: boolean[];
}

export interface ExpenseItem {
  id: string;
  description: string;
  category: 'home_office' | 'travel' | 'phone_data' | 'equipment' | 'other';
  amount: number;
  date: string;
}

export interface TaxResult {
  annual_taxable_income: number;
  annual_gross_tax: number;
  age_based_rebates: number;
  medical_scheme_fees_tax_credit: number;
  additional_medical_expenses_tax_credit: number;
  net_tax_annual: number;
  net_tax_per_period: number;
  effective_tax_rate: number;
  age_threshold: number;
  // New fields
  business_profit: number;
  total_business_expenses: number;
  is_provisional_taxpayer: boolean;
  provisional_tax_1st: number; // Due Aug
  provisional_tax_2nd: number; // Due Feb
}

// Constants for 2025/2026
const BRACKETS = [
  { up_to: 237100, base: 0, rate: 0.18, threshold: 0 },
  { up_to: 370500, base: 42678, rate: 0.26, threshold: 237100 },
  { up_to: 512800, base: 77362, rate: 0.31, threshold: 370500 },
  { up_to: 673000, base: 121475, rate: 0.36, threshold: 512800 },
  { up_to: 857900, base: 179147, rate: 0.39, threshold: 673000 },
  { up_to: 1817000, base: 251258, rate: 0.41, threshold: 857900 },
  { up_to: Infinity, base: 644489, rate: 0.45, threshold: 1817000 },
];

const REBATES = {
  primary: 17235,
  secondary: 9444,
  tertiary: 3145,
};

const THRESHOLDS = {
  under_65: 95750,
  age_65_to_74: 148217,
  age_75_plus: 165689,
};

const MEDICAL_CREDITS = {
  main: 364,
  first_dep: 364,
  additional_dep: 246,
};

export function calculateTax(inputs: TaxInputs): TaxResult {
  // 1. Annualise income and deductions
  const isMonthly = inputs.period === 'monthly';
  const factor = isMonthly ? 12 : 1;

  const annual_salary = inputs.gross_income * factor;
  const annual_other_deductions = inputs.other_deductions * factor;

  // Business calculations (Always annual inputs for simplicity in logic, but we'll handle inputs carefully)
  // Assuming business inputs are ANNUAL for now in the UI, or we treat them same as period?
  // Let's assume the UI will ask for "Annual" or "Monthly" for business too? 
  // For simplicity, let's apply the same factor to business income/expenses if they are entered as monthly.
  const business_income = inputs.business_income * factor;

  // Process subscriptions - calculate annual costs
  let subscription_equipment_cost = 0;
  let subscription_other_cost = 0;

  inputs.subscriptions?.forEach(sub => {
    const activeMonths = sub.activeMonths.filter(Boolean).length;
    const annualCost = sub.monthlyRate * activeMonths;

    if (sub.category === 'equipment') {
      subscription_equipment_cost += annualCost;
    } else {
      subscription_other_cost += annualCost;
    }
  });

  const business_expenses_total =
    inputs.business_expenses.home_office + // Already annual from HomeOfficeCalculator
    (inputs.business_expenses.travel +
      inputs.business_expenses.phone_data +
      inputs.business_expenses.equipment +
      inputs.business_expenses.other) * factor +
    subscription_equipment_cost +
    subscription_other_cost;

  const business_profit = Math.max(0, business_income - business_expenses_total);

  // Total Income (Salary + Business Profit)
  const total_income_for_ret_cap = annual_salary + business_profit;

  // 2. Retirement contribution
  // Capped at 27.5% of annual gross (salary + business profit) or R350k
  const raw_retirement = (inputs.retirement_contribution_percent / 100) * annual_salary; // Usually % of salary
  // Note: Freelancers might contribute fixed amounts. For now, we assume the input % is on SALARY. 
  // If they are pure freelancers, salary is 0. We might need a "Retirement Annuity (Rand Amount)" input for freelancers.
  // Let's stick to the % of salary for now, but maybe add a "RA Contribution (Rand)" later. 
  // For this step, let's assume the % applies to the Salary portion. 
  // If Salary is 0, this is 0. 
  // *Correction*: Freelancers contribute to RA. We should probably allow a Rand value input for RA.
  // But to keep existing logic working:

  const retirement_contribution = Math.min(
    raw_retirement,
    total_income_for_ret_cap * 0.275,
    350000
  );

  // 3. Taxable income
  const taxable_income = Math.max(
    0,
    total_income_for_ret_cap - retirement_contribution - annual_other_deductions
  );

  // 4. Gross Tax
  let gross_tax = 0;
  for (const bracket of BRACKETS) {
    if (taxable_income > bracket.threshold) {
      // We find the bracket where taxable_income falls, or calculate progressively?
      // The brackets definition provided: "pick the correct band and apply: tax = base + (taxable_income - threshold) * rate"
      // This implies we just find the single band it falls into.
      if (taxable_income <= bracket.up_to) {
        gross_tax = bracket.base + (taxable_income - bracket.threshold) * bracket.rate;
        break;
      }
    }
  }
  // Handle the last bracket (Infinity)
  if (taxable_income > 1817000) {
    const topBracket = BRACKETS[BRACKETS.length - 1];
    gross_tax = topBracket.base + (taxable_income - topBracket.threshold) * topBracket.rate;
  }

  // 5. Age-based rebates
  let rebates = REBATES.primary; // Everyone gets primary? Usually yes, unless specific exclusions, but for this calc we assume yes.
  // Actually, standard rule: Primary rebate applies to all natural persons.
  if (inputs.age >= 65) {
    rebates += REBATES.secondary;
  }
  if (inputs.age >= 75) {
    rebates += REBATES.tertiary;
  }

  // Threshold for display
  let age_threshold = THRESHOLDS.under_65;
  if (inputs.age >= 75) age_threshold = THRESHOLDS.age_75_plus;
  else if (inputs.age >= 65) age_threshold = THRESHOLDS.age_65_to_74;

  // 6. Medical Scheme Fees Tax Credit (MTC)
  // MTC_month = main + firstDep + additionalDeps
  // main = 364
  // firstDep = 364 (if dependants >= 1)
  // additionalDeps = 246 * (dependants - 1)
  let mtc_monthly = 0;
  // Assuming the taxpayer is the main member if they have contributions or months covered.
  // If months_covered_medical > 0, we assume there is a main member.
  if (inputs.months_covered_medical > 0) {
    mtc_monthly += MEDICAL_CREDITS.main;
    if (inputs.dependants_on_scheme > 0) {
      mtc_monthly += MEDICAL_CREDITS.first_dep;
      if (inputs.dependants_on_scheme > 1) {
        mtc_monthly += MEDICAL_CREDITS.additional_dep * (inputs.dependants_on_scheme - 1);
      }
    }
  }
  const mtc_annual = mtc_monthly * Math.min(inputs.months_covered_medical, 12);

  // 7. Additional Medical Expenses Tax Credit (AMTC)
  let amtc = 0;
  const qualifying_out_of_pocket = inputs.qualifying_medical_out_of_pocket;
  const med_contributions_annual = inputs.medical_contributions_annual;

  // Check if 65+ or disability
  // Note: inputs.has_disability_or_65_plus is a checkbox. 
  // The rule says: "If taxpayer is 65 or older OR there is a disability..."
  // So we check age OR the checkbox.
  const is_65_plus = inputs.age >= 65;
  const has_disability = inputs.has_disability_or_65_plus;
  // Wait, the checkbox label is "Disability in household (or age 65+)". 
  // If the user checks it, we treat it as the special category.
  // Also if age >= 65, we treat it as special category regardless of checkbox?
  // The prompt says: "Tick if the taxpayer, spouse or child is a person with a disability. For 65+, the AMTC rules are similar."
  // So effectively, if age >= 65 OR checkbox is true.

  if (is_65_plus || has_disability) {
    // Rule: 33.3% * (qualifying_out_of_pocket + max(0, med_contributions_annual - 3 * mtc_annual))
    const excess_contributions = Math.max(0, med_contributions_annual - (3 * mtc_annual));
    amtc = 0.333 * (qualifying_out_of_pocket + excess_contributions);
  } else {
    // Rule: 25% * max(0, (qualifying_out_of_pocket + max(0, med_contributions_annual - 4 * mtc_annual)) - 0.075 * taxable_income)
    const excess_contributions = Math.max(0, med_contributions_annual - (4 * mtc_annual));
    const total_excess_med = qualifying_out_of_pocket + excess_contributions;
    const threshold_75 = 0.075 * taxable_income;
    amtc = 0.25 * Math.max(0, total_excess_med - threshold_75);
  }

  // 8. Total credits
  const total_credits = rebates + mtc_annual + amtc;

  // 9. Net tax
  const net_tax_annual = Math.max(0, gross_tax - total_credits);

  // 10. Net tax per period
  const net_tax_per_period = isMonthly ? (net_tax_annual / 12) : net_tax_annual;

  // 11. Effective tax rate
  const effective_tax_rate = total_income_for_ret_cap > 0
    ? (net_tax_annual / total_income_for_ret_cap) * 100
    : 0;

  // 12. Provisional Tax Logic
  // A provisional taxpayer is generally someone who earns income other than remuneration (salary).
  // Threshold: If non-salary income > R30,000 (and total taxable income > tax threshold).
  const is_provisional_taxpayer = (business_profit > 30000) && (taxable_income > age_threshold);

  let provisional_tax_1st = 0;
  let provisional_tax_2nd = 0;

  if (is_provisional_taxpayer) {
    // Very simplified estimation:
    // 1st Prov (Aug): Half of estimated annual tax liability.
    // 2nd Prov (Feb): Total estimated tax liability minus 1st payment.
    // (Ignoring PAYE credits for now as we don't ask for PAYE paid).
    // If they have a salary, PAYE is usually deducted. We should ideally subtract PAYE from Prov Tax.
    // For this "Freelancer" focus, let's assume the Net Tax Annual is what they owe in total.
    // If they have a salary, PAYE covers that portion.
    // Let's approximate: Prov Tax covers the tax on the *Business* portion.

    // Better approach for the user: Show the TOTAL tax due at these dates, assuming no PAYE paid yet?
    // Or assume PAYE is paid on salary?
    // Let's assume PAYE is paid on Salary accurately.
    // Tax on Salary alone:
    // We can't easily separate because of progressive brackets.
    // Strategy: Calculate tax on Salary alone. The difference is roughly what's due for Prov Tax.

    // 1. Calculate tax on just salary (after salary-related deductions)
    // This is complex. Let's keep it simple:
    // Show the TOTAL tax liability split into two payments, but add a note "Less any PAYE deducted by employer".

    provisional_tax_1st = net_tax_annual / 2;
    provisional_tax_2nd = net_tax_annual - provisional_tax_1st;
  }

  return {
    annual_taxable_income: taxable_income,
    annual_gross_tax: gross_tax,
    age_based_rebates: rebates,
    medical_scheme_fees_tax_credit: mtc_annual,
    additional_medical_expenses_tax_credit: amtc,
    net_tax_annual,
    net_tax_per_period,
    effective_tax_rate,
    age_threshold,
    business_profit,
    total_business_expenses: business_expenses_total,
    is_provisional_taxpayer,
    provisional_tax_1st,
    provisional_tax_2nd
  };
}

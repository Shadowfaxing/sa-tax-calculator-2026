import { TaxInputs } from '../utils/saTax2026';

const STORAGE_KEY = 'sa_tax_calculator_data';

export const saveToLocalStorage = (inputs: TaxInputs): void => {
    try {
        const data = JSON.stringify(inputs);
        localStorage.setItem(STORAGE_KEY, data);
    } catch (error) {
        console.error('Failed to save data:', error);
    }
};

export const loadFromLocalStorage = (): TaxInputs | null => {
    try {
        const data = localStorage.getItem(STORAGE_KEY);
        if (data) {
            const parsed = JSON.parse(data);
            // Migration: Add default home_office_data if it doesn't exist
            if (!parsed.home_office_data) {
                parsed.home_office_data = {
                    officeArea: 0,
                    totalHomeArea: 0,
                    monthlyRent: 0,
                    monthlyRates: 0,
                    monthlyElectricity: 0,
                    monthlyWater: 0,
                    monthlyInternet: 0,
                    monthlyInsurance: 0,
                    monthlyMaintenance: 0,
                };
            }
            if (!parsed.monthly_income) {
                parsed.monthly_income = {};
            }
            return parsed;
        }
    } catch (error) {
        console.error('Failed to load data:', error);
    }
    return null;
};

export const clearLocalStorage = (): void => {
    try {
        localStorage.removeItem(STORAGE_KEY);
    } catch (error) {
        console.error('Failed to clear data:', error);
    }
};

export const exportToJSON = (inputs: TaxInputs): void => {
    const data = JSON.stringify(inputs, null, 2);
    const blob = new Blob([data], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `tax-calculator-backup-${new Date().toISOString().split('T')[0]}.json`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
};

export const importFromJSON = (file: File): Promise<TaxInputs | null> => {
    return new Promise((resolve) => {
        const reader = new FileReader();
        reader.onload = (e) => {
            try {
                const data = JSON.parse(e.target?.result as string);
                resolve(data);
            } catch (error) {
                console.error('Failed to import data:', error);
                resolve(null);
            }
        };
        reader.readAsText(file);
    });
};

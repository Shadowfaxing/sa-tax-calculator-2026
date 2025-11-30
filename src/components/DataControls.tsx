import React, { useRef } from 'react';
import { TaxInputs } from '../utils/saTax2026';
import { saveToLocalStorage, clearLocalStorage, exportToJSON, importFromJSON } from '../utils/storage';

interface DataControlsProps {
    inputs: TaxInputs;
    onLoad: (inputs: TaxInputs) => void;
    onClear: () => void;
}

export default function DataControls({ inputs, onLoad, onClear }: DataControlsProps) {
    const fileInputRef = useRef<HTMLInputElement>(null);

    const handleSave = () => {
        saveToLocalStorage(inputs);
        alert('✅ Progress saved! Your data will be here next time you visit.');
    };

    const handleExport = () => {
        exportToJSON(inputs);
    };

    const handleImport = async (e: React.ChangeEvent<HTMLInputElement>) => {
        const file = e.target.files?.[0];
        if (file) {
            const data = await importFromJSON(file);
            if (data) {
                onLoad(data);
                alert('✅ Data imported successfully!');
            } else {
                alert('❌ Failed to import file. Please check the file format.');
            }
        }
        // Reset input so same file can be imported again
        if (fileInputRef.current) {
            fileInputRef.current.value = '';
        }
    };

    const handleClear = () => {
        if (confirm('⚠️ This will clear all your data and start fresh. Are you sure?')) {
            clearLocalStorage();
            onClear();
            alert('✅ Data cleared. Starting with a clean slate.');
        }
    };

    return (
        <div className="bg-white rounded-xl border border-slate-200 p-4 shadow-sm">
            <h3 className="text-sm font-semibold text-slate-700 uppercase tracking-wider mb-3">
                💾 Save Your Work
            </h3>

            <div className="grid grid-cols-2 md:grid-cols-4 gap-2">
                <button
                    onClick={handleSave}
                    className="flex items-center justify-center gap-1.5 px-3 py-2 bg-blue-600 text-white rounded-lg text-sm font-medium hover:bg-blue-700 transition-colors"
                >
                    <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                        <path d="M19 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11l5 5v11a2 2 0 0 1-2 2z" />
                        <polyline points="17 21 17 13 7 13 7 21" />
                        <polyline points="7 3 7 8 15 8" />
                    </svg>
                    Save
                </button>

                <button
                    onClick={handleExport}
                    className="flex items-center justify-center gap-1.5 px-3 py-2 bg-green-600 text-white rounded-lg text-sm font-medium hover:bg-green-700 transition-colors"
                >
                    <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                        <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
                        <polyline points="7 10 12 15 17 10" />
                        <line x1="12" y1="15" x2="12" y2="3" />
                    </svg>
                    Export
                </button>

                <button
                    onClick={() => fileInputRef.current?.click()}
                    className="flex items-center justify-center gap-1.5 px-3 py-2 bg-purple-600 text-white rounded-lg text-sm font-medium hover:bg-purple-700 transition-colors"
                >
                    <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                        <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
                        <polyline points="17 8 12 3 7 8" />
                        <line x1="12" y1="3" x2="12" y2="15" />
                    </svg>
                    Import
                </button>

                <button
                    onClick={handleClear}
                    className="flex items-center justify-center gap-1.5 px-3 py-2 bg-slate-600 text-white rounded-lg text-sm font-medium hover:bg-slate-700 transition-colors"
                >
                    <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                        <polyline points="3 6 5 6 21 6" />
                        <path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2" />
                    </svg>
                    Clear
                </button>
            </div>

            <input
                ref={fileInputRef}
                type="file"
                accept=".json"
                onChange={handleImport}
                className="hidden"
            />

            <p className="text-xs text-slate-500 mt-3 text-center">
                Auto-saved to your browser. Export for backup or to share with your accountant.
            </p>
        </div>
    );
}

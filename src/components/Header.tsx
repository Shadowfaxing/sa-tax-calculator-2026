
import React from 'react';

export default function Header() {
    return (
        <header className="mb-8 text-center">
            <h1 className="text-3xl md:text-4xl font-bold text-slate-800 mb-2">
                South Africa Income Tax Calculator
            </h1>
            <div className="flex flex-col items-center justify-center gap-2">
                <h2 className="text-xl text-slate-600 font-medium">Tax year 2025/26</h2>
                <span className="inline-block bg-blue-100 text-blue-800 text-xs px-3 py-1 rounded-full font-semibold">
                    Educational estimate, not official advice
                </span>
            </div>
        </header>
    );
}

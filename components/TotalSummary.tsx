import React from 'react';

interface TotalSummaryProps {
  total: number;
  currencyFormatter: Intl.NumberFormat;
}

const TotalSummary: React.FC<TotalSummaryProps> = ({ total, currencyFormatter }) => {
  return (
    <div className="bg-white rounded-xl shadow-lg p-4 sm:p-6 flex justify-between items-center mb-8 border-t-4 border-emerald-500">
      <h2 className="text-xl sm:text-2xl font-bold text-slate-800">Total da Compra:</h2>
      <p className="text-3xl sm:text-4xl font-extrabold tracking-tight text-emerald-600">
        {currencyFormatter.format(total)}
      </p>
    </div>
  );
};

export default TotalSummary;

import React, { useState } from 'react';

const MultiplicationGrid: React.FC = () => {
  const [highlighted, setHighlighted] = useState<{ r: number; c: number } | null>(null);

  const numbers = Array.from({ length: 10 }, (_, i) => i + 1);

  return (
    <div className="flex flex-col items-center justify-center p-4 animate-fade-in">
      <h2 className="text-2xl font-bold text-indigo-700 mb-6">Таблица Пифагора</h2>
      
      <div className="overflow-x-auto p-4 bg-white rounded-2xl shadow-xl border-4 border-indigo-100">
        <table className="border-separate border-spacing-0">
          <thead>
            <tr>
              <th className="p-2"></th>
              {numbers.map((n) => (
                <th key={n} className="p-2 text-indigo-500 font-bold text-lg w-12 h-12">
                  {n}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {numbers.map((row) => (
              <tr key={row}>
                <th className="p-2 text-indigo-500 font-bold text-lg w-12 h-12">{row}</th>
                {numbers.map((col) => {
                  const isRowActive = highlighted?.r === row;
                  const isColActive = highlighted?.c === col;
                  const isIntersect = isRowActive && isColActive;
                  
                  let bgClass = "bg-white hover:bg-indigo-50";
                  let textClass = "text-gray-600";
                  let cellStyle = "border border-indigo-100";

                  if (isIntersect) {
                    // Active cell (hovered)
                    bgClass = "bg-indigo-600 scale-125 shadow-2xl z-30 rounded-xl ring-4 ring-indigo-200 relative";
                    textClass = "text-white font-extrabold text-2xl";
                    cellStyle = "border-none"; // Remove border to look cleaner when popped
                  } else if (isRowActive || isColActive) {
                    // Row/Col highlighting
                    bgClass = "bg-indigo-100 scale-105 z-10 shadow-sm relative";
                    textClass = "text-indigo-800 font-bold";
                    cellStyle = "border border-indigo-200";
                  }

                  return (
                    <td
                      key={`${row}-${col}`}
                      className={`text-center cursor-pointer transition-all duration-200 ease-out w-12 h-12 ${cellStyle} ${bgClass}`}
                      onMouseEnter={() => setHighlighted({ r: row, c: col })}
                      onMouseLeave={() => setHighlighted(null)}
                    >
                      <span className={`block transition-all duration-200 ${textClass}`}>{row * col}</span>
                    </td>
                  );
                })}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <p className="mt-4 text-gray-500 text-sm">Наведи на ячейку, чтобы подсветить множители!</p>
    </div>
  );
};

export default MultiplicationGrid;
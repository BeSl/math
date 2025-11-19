import React from 'react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Cell } from 'recharts';
import { QuizResult } from '../types';
import { Trophy, TrendingUp, Calendar } from 'lucide-react';

interface StatsProps {
  history: QuizResult[];
}

const Stats: React.FC<StatsProps> = ({ history }) => {
  // Process data for the chart (last 10 games)
  const data = history.slice(-10).map((h, idx) => ({
    name: `Игра ${idx + 1}`,
    score: h.correct,
    total: h.total,
    date: new Date(h.date).toLocaleDateString()
  }));

  const totalCorrect = history.reduce((acc, curr) => acc + curr.correct, 0);
  const totalQuestions = history.reduce((acc, curr) => acc + curr.total, 0);
  const accuracy = totalQuestions > 0 ? Math.round((totalCorrect / totalQuestions) * 100) : 0;

  return (
    <div className="p-4 max-w-4xl mx-auto">
      <h2 className="text-2xl font-bold text-gray-800 mb-6">Твои успехи</h2>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8">
        <div className="bg-white p-6 rounded-2xl shadow-sm border border-yellow-100 flex items-center gap-4">
          <div className="p-3 bg-yellow-100 text-yellow-600 rounded-full">
            <Trophy size={24} />
          </div>
          <div>
            <p className="text-sm text-gray-500">Всего решено</p>
            <p className="text-2xl font-bold text-gray-800">{totalCorrect}</p>
          </div>
        </div>
        
        <div className="bg-white p-6 rounded-2xl shadow-sm border border-green-100 flex items-center gap-4">
          <div className="p-3 bg-green-100 text-green-600 rounded-full">
            <TrendingUp size={24} />
          </div>
          <div>
            <p className="text-sm text-gray-500">Точность</p>
            <p className="text-2xl font-bold text-gray-800">{accuracy}%</p>
          </div>
        </div>

        <div className="bg-white p-6 rounded-2xl shadow-sm border border-indigo-100 flex items-center gap-4">
          <div className="p-3 bg-indigo-100 text-indigo-600 rounded-full">
            <Calendar size={24} />
          </div>
          <div>
            <p className="text-sm text-gray-500">Игр сыграно</p>
            <p className="text-2xl font-bold text-gray-800">{history.length}</p>
          </div>
        </div>
      </div>

      <div className="bg-white p-6 rounded-2xl shadow-lg h-80">
        <h3 className="text-lg font-semibold text-gray-700 mb-4">График последних игр</h3>
        {history.length > 0 ? (
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={data}>
              <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f0f0f0" />
              <XAxis dataKey="name" hide />
              <YAxis allowDecimals={false} />
              <Tooltip 
                contentStyle={{ borderRadius: '8px', border: 'none', boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1)' }}
                cursor={{fill: '#f8fafc'}}
              />
              <Bar dataKey="score" radius={[4, 4, 0, 0]}>
                 {data.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.score > 5 ? '#4ade80' : '#818cf8'} />
                  ))}
              </Bar>
            </BarChart>
          </ResponsiveContainer>
        ) : (
            <div className="h-full flex items-center justify-center text-gray-400">
                Пока нет данных. Сыграй в игру!
            </div>
        )}
      </div>
    </div>
  );
};

export default Stats;
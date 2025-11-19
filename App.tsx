import React, { useState, useEffect } from 'react';
import { AppView, QuizResult } from './types';
import MultiplicationGrid from './components/MultiplicationGrid';
import QuizMode from './components/QuizMode';
import Stats from './components/Stats';
import AIChat from './components/AIChat';
import { Grid, Gamepad2, BarChart3, MessageSquare, GraduationCap } from 'lucide-react';

const App: React.FC = () => {
  const [currentView, setCurrentView] = useState<AppView>(AppView.DASHBOARD);
  const [history, setHistory] = useState<QuizResult[]>([]);

  // Load history from local storage on mount
  useEffect(() => {
    const saved = localStorage.getItem('mathAppHistory');
    if (saved) {
      try {
        setHistory(JSON.parse(saved));
      } catch (e) {
        console.error("Failed to parse history", e);
      }
    }
  }, []);

  // Save history whenever it changes
  useEffect(() => {
    localStorage.setItem('mathAppHistory', JSON.stringify(history));
  }, [history]);

  const handleQuizFinish = (result: QuizResult) => {
    setHistory(prev => [...prev, result]);
    setCurrentView(AppView.STATS);
  };

  const NavButton = ({ view, icon: Icon, label }: { view: AppView, icon: any, label: string }) => (
    <button
      onClick={() => setCurrentView(view)}
      className={`flex flex-col items-center justify-center p-3 w-full md:w-auto rounded-xl transition-all duration-200 ${
        currentView === view 
          ? 'bg-indigo-600 text-white shadow-lg scale-105' 
          : 'bg-white text-gray-500 hover:bg-indigo-50 hover:text-indigo-600'
      }`}
    >
      <Icon size={24} className="mb-1" />
      <span className="text-xs font-semibold">{label}</span>
    </button>
  );

  return (
    <div className="min-h-screen flex flex-col bg-gray-50">
      {/* Header */}
      <header className="bg-white shadow-sm z-20 sticky top-0">
        <div className="max-w-5xl mx-auto px-4 py-3 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="bg-indigo-600 p-2 rounded-lg">
                <GraduationCap className="text-white w-6 h-6" />
            </div>
            <h1 className="text-xl md:text-2xl font-extrabold text-gray-800 tracking-tight">
              Умножай-ка
            </h1>
          </div>
          
          {/* Desktop Nav */}
          <nav className="hidden md:flex gap-2">
            <NavButton view={AppView.DASHBOARD} icon={Grid} label="Таблица" />
            <NavButton view={AppView.QUIZ} icon={Gamepad2} label="Тренировка" />
            <NavButton view={AppView.STATS} icon={BarChart3} label="Успехи" />
            <NavButton view={AppView.AI_TUTOR} icon={MessageSquare} label="AI Учитель" />
          </nav>
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-1 container mx-auto px-4 py-6 max-w-5xl">
        {currentView === AppView.DASHBOARD && <MultiplicationGrid />}
        {currentView === AppView.QUIZ && <QuizMode onFinish={handleQuizFinish} />}
        {currentView === AppView.STATS && <Stats history={history} />}
        {currentView === AppView.AI_TUTOR && <AIChat />}
      </main>

      {/* Mobile Bottom Nav */}
      <div className="md:hidden fixed bottom-0 left-0 right-0 bg-white border-t border-gray-200 p-2 flex justify-around z-30 safe-area-pb">
        <NavButton view={AppView.DASHBOARD} icon={Grid} label="Таблица" />
        <NavButton view={AppView.QUIZ} icon={Gamepad2} label="Игра" />
        <NavButton view={AppView.STATS} icon={BarChart3} label="Успехи" />
        <NavButton view={AppView.AI_TUTOR} icon={MessageSquare} label="AI" />
      </div>
    </div>
  );
};

export default App;
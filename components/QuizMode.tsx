import React, { useState, useEffect, useCallback } from 'react';
import { MultiplicationQuestion, QuizResult } from '../types';
import { generateMathExplanation, generateWordProblem } from '../services/geminiService';
import { Brain, Lightbulb, Sparkles, ChevronRight, RefreshCw } from 'lucide-react';

interface QuizModeProps {
  onFinish: (result: QuizResult) => void;
}

const QuizMode: React.FC<QuizModeProps> = ({ onFinish }) => {
  const [question, setQuestion] = useState<MultiplicationQuestion | null>(null);
  const [selectedOption, setSelectedOption] = useState<number | null>(null);
  const [isCorrect, setIsCorrect] = useState<boolean | null>(null);
  const [score, setScore] = useState(0);
  const [totalQuestions, setTotalQuestions] = useState(0);
  const [aiHint, setAiHint] = useState<string>("");
  const [aiProblem, setAiProblem] = useState<string>("");
  const [loadingHint, setLoadingHint] = useState(false);
  const [loadingProblem, setLoadingProblem] = useState(false);

  const generateQuestion = useCallback(() => {
    const n1 = Math.floor(Math.random() * 9) + 2; // 2 to 10
    const n2 = Math.floor(Math.random() * 9) + 2;
    const ans = n1 * n2;

    // Generate distractors
    const opts = new Set<number>();
    opts.add(ans);
    while (opts.size < 4) {
      const d = Math.floor(Math.random() * 80) + 4;
      if (d !== ans) opts.add(d);
    }

    setQuestion({
      num1: n1,
      num2: n2,
      answer: ans,
      options: Array.from(opts).sort(() => Math.random() - 0.5)
    });
    setSelectedOption(null);
    setIsCorrect(null);
    setAiHint("");
    setAiProblem("");
  }, []);

  useEffect(() => {
    generateQuestion();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const handleOptionClick = (opt: number) => {
    if (selectedOption !== null || !question) return; // Prevent double clicking

    setSelectedOption(opt);
    const correct = opt === question.answer;
    setIsCorrect(correct);
    setTotalQuestions(prev => prev + 1);
    
    if (correct) {
      setScore(prev => prev + 1);
      // Auto advance after delay
      setTimeout(() => {
        generateQuestion();
      }, 1500);
    }
  };

  const handleGetHint = async () => {
    if (!question) return;
    setLoadingHint(true);
    const hint = await generateMathExplanation(question.num1, question.num2);
    setAiHint(hint);
    setLoadingHint(false);
  };

  const handleGetWordProblem = async () => {
    if (!question) return;
    setLoadingProblem(true);
    const problem = await generateWordProblem(question.num1, question.num2);
    setAiProblem(problem);
    setLoadingProblem(false);
  };

  if (!question) return <div className="p-8 text-center">Загрузка...</div>;

  return (
    <div className="max-w-2xl mx-auto p-4">
      <div className="flex justify-between items-center mb-6 bg-white p-4 rounded-xl shadow-sm">
        <div className="text-gray-600">
          Вопрос: <span className="font-bold text-indigo-600">{totalQuestions + 1}</span>
        </div>
        <div className="text-gray-600">
          Очки: <span className="font-bold text-green-600">{score}</span>
        </div>
        <button 
          onClick={() => onFinish({ total: totalQuestions, correct: score, wrong: totalQuestions - score, date: new Date().toISOString() })}
          className="text-sm text-red-500 hover:bg-red-50 px-3 py-1 rounded-lg transition-colors"
        >
          Завершить
        </button>
      </div>

      <div className="bg-white rounded-3xl shadow-xl p-8 text-center mb-6 relative overflow-hidden">
        <div className="absolute top-0 left-0 w-full h-2 bg-gray-100">
            <div 
                className="h-full bg-indigo-500 transition-all duration-500"
                style={{ width: `${Math.min((score / 10) * 100, 100)}%` }}
            />
        </div>

        <div className="text-6xl font-black text-gray-800 mb-8 flex justify-center items-center gap-4">
          <span>{question.num1}</span>
          <span className="text-indigo-400">×</span>
          <span>{question.num2}</span>
          <span className="text-gray-400">=</span>
          <span className="text-indigo-600 w-24 border-b-4 border-gray-200 inline-block min-h-[4rem]">
            {selectedOption !== null ? selectedOption : "?"}
          </span>
        </div>

        <div className="grid grid-cols-2 gap-4 mb-8">
          {question.options.map((opt) => {
            let btnClass = "bg-indigo-50 hover:bg-indigo-100 text-indigo-700 border-2 border-indigo-200";
            if (selectedOption !== null) {
              if (opt === question.answer) btnClass = "bg-green-500 text-white border-green-600 shadow-lg transform scale-105";
              else if (opt === selectedOption) btnClass = "bg-red-400 text-white border-red-500";
              else btnClass = "bg-gray-50 text-gray-300 border-gray-100";
            }

            return (
              <button
                key={opt}
                disabled={selectedOption !== null}
                onClick={() => handleOptionClick(opt)}
                className={`p-6 rounded-2xl text-3xl font-bold transition-all duration-200 ${btnClass}`}
              >
                {opt}
              </button>
            );
          })}
        </div>

        {/* AI Helper Section */}
        <div className="flex flex-wrap justify-center gap-3">
           {!isCorrect && selectedOption !== null && (
                <div className="w-full mb-4 animate-bounce">
                    <span className="text-red-500 font-bold text-lg">Попробуй запомнить правильный ответ: {question.answer}</span>
                </div>
           )}
           
           <button 
            onClick={handleGetHint} 
            disabled={loadingHint}
            className="flex items-center gap-2 px-4 py-2 bg-yellow-100 text-yellow-700 rounded-full hover:bg-yellow-200 transition-colors text-sm font-semibold"
           >
             {loadingHint ? <RefreshCw className="w-4 h-4 animate-spin"/> : <Lightbulb className="w-4 h-4"/>}
             Как запомнить?
           </button>

           <button 
            onClick={handleGetWordProblem}
            disabled={loadingProblem}
            className="flex items-center gap-2 px-4 py-2 bg-purple-100 text-purple-700 rounded-full hover:bg-purple-200 transition-colors text-sm font-semibold"
           >
             {loadingProblem ? <RefreshCw className="w-4 h-4 animate-spin"/> : <Brain className="w-4 h-4"/>}
             Задача
           </button>
        </div>

        {/* AI Response Display */}
        {(aiHint || aiProblem) && (
          <div className="mt-6 p-4 bg-gradient-to-r from-blue-50 to-indigo-50 rounded-xl border border-blue-100 text-left animate-fade-in">
             <div className="flex items-start gap-3">
                <Sparkles className="w-6 h-6 text-indigo-500 flex-shrink-0 mt-1" />
                <div>
                    <h4 className="font-bold text-indigo-800 text-sm mb-1">AI Подсказка:</h4>
                    <p className="text-gray-700 text-sm leading-relaxed whitespace-pre-wrap">
                        {aiHint || aiProblem}
                    </p>
                </div>
             </div>
          </div>
        )}

        {selectedOption !== null && !isCorrect && (
           <button 
             onClick={generateQuestion}
             className="mt-6 flex items-center justify-center w-full py-3 bg-indigo-600 text-white rounded-xl font-bold hover:bg-indigo-700 transition-colors"
           >
             Следующий пример <ChevronRight className="ml-2"/>
           </button>
        )}
      </div>
    </div>
  );
};

export default QuizMode;
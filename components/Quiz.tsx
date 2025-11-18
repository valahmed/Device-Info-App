import React, { useState } from 'react';
import { QuizQuestion } from '../types';

const questions: QuizQuestion[] = [
  { id: 1, category: 'Hardware', question: 'What does CPU stand for?', options: ['Central Processing Unit', 'Computer Personal Unit', 'Central Power Unit', 'Core Processor Unit'], correctAnswer: 0 },
  { id: 2, category: 'Android', question: 'Which component handles graphics rendering?', options: ['ALU', 'GPU', 'FPU', 'RAM'], correctAnswer: 1 },
  { id: 3, category: 'Tech', question: 'What is the purpose of RAM?', options: ['Long-term storage', 'Cooling', 'Temporary working memory', 'Power supply'], correctAnswer: 2 },
  { id: 4, category: 'Hardware', question: 'What sensor measures rotation?', options: ['Accelerometer', 'Barometer', 'Gyroscope', 'Proximity'], correctAnswer: 2 },
];

const Quiz: React.FC = () => {
  const [started, setStarted] = useState(false);
  const [currentQ, setCurrentQ] = useState(0);
  const [score, setScore] = useState(0);
  const [finished, setFinished] = useState(false);
  const [selected, setSelected] = useState<number | null>(null);

  const handleAnswer = (idx: number) => {
    setSelected(idx);
    setTimeout(() => {
      if (idx === questions[currentQ].correctAnswer) {
        setScore(s => s + 1);
      }
      if (currentQ < questions.length - 1) {
        setCurrentQ(c => c + 1);
        setSelected(null);
      } else {
        setFinished(true);
      }
    }, 1000);
  };

  const reset = () => {
    setStarted(false);
    setCurrentQ(0);
    setScore(0);
    setFinished(false);
    setSelected(null);
  };

  if (!started) {
    return (
      <div className="p-8 h-full flex flex-col items-center justify-center text-center space-y-6 animate-fade-in">
        <div className="w-24 h-24 bg-gradient-to-br from-primary to-secondary rounded-full flex items-center justify-center shadow-xl shadow-primary/20">
          <i className="fas fa-brain text-4xl text-white"></i>
        </div>
        <div>
          <h2 className="text-2xl font-bold mb-2 text-slate-800 dark:text-white">Tech Quiz Challenge</h2>
          <p className="text-slate-500 dark:text-slate-400">Test your knowledge of hardware, Android, and computer science!</p>
        </div>
        <button onClick={() => setStarted(true)} className="bg-slate-900 dark:bg-white text-white dark:text-dark font-bold py-3 px-8 rounded-full hover:scale-105 transition-transform shadow-lg">
          Start Quiz
        </button>
      </div>
    );
  }

  if (finished) {
    return (
      <div className="p-8 h-full flex flex-col items-center justify-center text-center space-y-6 animate-fade-in">
        <h2 className="text-3xl font-bold text-slate-800 dark:text-white">Quiz Complete!</h2>
        <div className="text-6xl font-mono font-bold text-primary">
          {score}/{questions.length}
        </div>
        <p className="text-slate-500 dark:text-slate-400">
          {score === questions.length ? "Perfect Score! You are a Tech Genius!" : "Great effort! Keep learning."}
        </p>
        <button onClick={reset} className="bg-slate-200 dark:bg-slate-700 py-2 px-6 rounded-full hover:bg-slate-300 dark:hover:bg-slate-600 text-slate-800 dark:text-white font-medium transition-colors">
          Play Again
        </button>
      </div>
    );
  }

  const q = questions[currentQ];

  return (
    <div className="p-6 h-full flex flex-col pb-24 animate-fade-in">
      <div className="flex justify-between items-center mb-8">
        <span className="text-xs uppercase tracking-wider text-slate-500 font-bold">{q.category}</span>
        <span className="bg-slate-200 dark:bg-slate-800 px-3 py-1 rounded-full text-xs text-slate-700 dark:text-slate-300 font-mono">{currentQ + 1} / {questions.length}</span>
      </div>

      <h3 className="text-xl font-semibold mb-8 text-slate-800 dark:text-white">{q.question}</h3>

      <div className="space-y-3">
        {q.options.map((opt, idx) => {
           let bgClass = "bg-white dark:bg-slate-800 hover:bg-slate-50 dark:hover:bg-slate-700 border border-slate-200 dark:border-transparent";
           let textClass = "text-slate-800 dark:text-slate-200";
           
           if (selected !== null) {
             if (idx === q.correctAnswer) {
                 bgClass = "bg-green-500/90 border-green-600";
                 textClass = "text-white";
             }
             else if (idx === selected) {
                 bgClass = "bg-red-500/90 border-red-600";
                 textClass = "text-white";
             }
             else {
                 bgClass = "bg-slate-100 dark:bg-slate-800 opacity-50";
             }
           }

           return (
             <button 
               key={idx} 
               onClick={() => selected === null && handleAnswer(idx)}
               className={`w-full p-4 rounded-xl text-left transition-all shadow-sm ${bgClass} ${textClass}`}
             >
               {opt}
             </button>
           )
        })}
      </div>
    </div>
  );
};

export default Quiz;

import React from 'react';
import type { Question } from '../types';

interface QuestionProps {
  question: Question;
  questionNumber: number;
  totalQuestions: number;
  onAnswer: (answerIndex: number) => void;
  selectedAnswer: number | null;
}

const QuestionComponent: React.FC<QuestionProps> = ({ question, questionNumber, totalQuestions, onAnswer, selectedAnswer }) => {
  const isAnswered = selectedAnswer !== null;

  const getButtonClass = (index: number) => {
    if (!isAnswered) {
      return "bg-white hover:bg-sky-100 text-slate-700 border-slate-300";
    }
    if (index === question.correctAnswerIndex) {
      return "bg-green-500 text-white border-green-600 scale-105";
    }
    if (index === selectedAnswer && index !== question.correctAnswerIndex) {
      return "bg-red-500 text-white border-red-600";
    }
    return "bg-white text-slate-700 border-slate-300 opacity-60";
  };
  
  return (
    <div className="w-full max-w-2xl p-6 md:p-8 bg-white rounded-2xl shadow-xl">
      <div className="mb-6">
        <p className="text-sm font-semibold text-blue-500">Question {questionNumber} / {totalQuestions}</p>
        <h2 className="text-xl md:text-2xl font-bold text-slate-800 mt-2">{question.question}</h2>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {question.options.map((option, index) => (
          <button
            key={index}
            onClick={() => onAnswer(index)}
            disabled={isAnswered}
            className={`w-full p-4 text-left rounded-lg border-2 font-semibold transition-all duration-300 ${getButtonClass(index)}`}
          >
            {option}
          </button>
        ))}
      </div>
      {isAnswered && (
        <div className="mt-6 p-4 rounded-lg bg-slate-50 border border-slate-200 animate-fade-in">
          <h3 className="font-bold text-slate-700">Explication :</h3>
          <p className="text-slate-600 mt-1">{question.explanation}</p>
        </div>
      )}
    </div>
  );
};

export default QuestionComponent;

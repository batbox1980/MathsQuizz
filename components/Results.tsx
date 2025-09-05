
import React from 'react';
import Button from './Button';

interface ResultsProps {
  score: number;
  totalQuestions: number;
  onRestart: () => void;
}

const Results: React.FC<ResultsProps> = ({ score, totalQuestions, onRestart }) => {
  const percentage = Math.round((score / totalQuestions) * 100);
  let message = "";
  let emoji = "";

  if (percentage >= 80) {
    message = "Excellent travail ! Tu es un champion des maths !";
    emoji = "🏆";
  } else if (percentage >= 50) {
    message = "Bien joué ! Tu es sur la bonne voie.";
    emoji = "👍";
  } else {
    message = "Ne te décourage pas, l'entraînement paie !";
    emoji = "💪";
  }

  return (
    <div className="w-full max-w-md text-center p-8 bg-white rounded-2xl shadow-xl flex flex-col items-center">
      <div className="text-6xl mb-4">{emoji}</div>
      <h2 className="text-2xl font-bold text-slate-800">Quiz Terminé !</h2>
      <p className="text-slate-600 mt-2">{message}</p>
      <div className="my-6 p-6 rounded-xl bg-gradient-to-br from-blue-500 to-teal-400 text-white w-full">
        <p className="text-lg">Ton score</p>
        <p className="text-5xl font-bold">{score} / {totalQuestions}</p>
        <p className="text-xl font-semibold mt-1">({percentage}%)</p>
      </div>
      <Button onClick={onRestart} className="bg-blue-500 hover:bg-blue-600 text-white focus:ring-blue-300 w-full">
        Recommencer le Quiz
      </Button>
    </div>
  );
};

export default Results;

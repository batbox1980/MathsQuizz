
import React, { useState, useCallback, useEffect } from 'react';
import { generateQuizQuestions } from './services/geminiService';
import type { Question } from './types';
import { QuizState } from './types';
import Header from './components/Header';
import QuestionComponent from './components/Question';
import Results from './components/Results';
import Button from './components/Button';

const LoadingSpinner: React.FC = () => (
    <div className="flex flex-col items-center justify-center text-center">
        <div className="animate-spin rounded-full h-16 w-16 border-b-4 border-blue-500"></div>
        <p className="mt-4 text-slate-600 font-semibold">Génération de ton quiz personnalisé...</p>
    </div>
);

const StartScreen: React.FC<{ onStart: () => void }> = ({ onStart }) => (
    <div className="w-full max-w-md text-center p-8 bg-white rounded-2xl shadow-xl flex flex-col items-center">
        <div className="text-6xl mb-4">🧠</div>
        <h2 className="text-2xl font-bold text-slate-800">Prêt à relever le défi ?</h2>
        <p className="text-slate-600 mt-2 mb-8">Clique sur le bouton ci-dessous pour commencer le quiz de mathématiques et voir si tu es prêt pour la 6ème !</p>
        <Button onClick={onStart} className="bg-blue-500 hover:bg-blue-600 text-white focus:ring-blue-300 w-full">
            Commencer le Quiz !
        </Button>
    </div>
);

const ErrorDisplay: React.FC<{ message: string; onRetry: () => void }> = ({ message, onRetry }) => (
    <div className="w-full max-w-md text-center p-8 bg-red-50 border-2 border-red-200 rounded-2xl shadow-lg">
        <div className="text-5xl mb-4">😢</div>
        <h2 className="text-2xl font-bold text-red-700">Oups !</h2>
        <p className="text-red-600 mt-2 mb-6">{message}</p>
        <Button onClick={onRetry} className="bg-red-500 hover:bg-red-600 text-white focus:ring-red-300">
            Réessayer
        </Button>
    </div>
);


const App: React.FC = () => {
    const [quizState, setQuizState] = useState<QuizState>(QuizState.START);
    const [questions, setQuestions] = useState<Question[]>([]);
    const [currentQuestionIndex, setCurrentQuestionIndex] = useState<number>(0);
    const [score, setScore] = useState<number>(0);
    const [selectedAnswer, setSelectedAnswer] = useState<number | null>(null);
    const [error, setError] = useState<string | null>(null);

    const startQuiz = useCallback(async () => {
        setQuizState(QuizState.LOADING);
        setError(null);
        try {
            const newQuestions = await generateQuizQuestions();
            if (newQuestions.length === 0) {
              throw new Error("L'IA n'a retourné aucune question. Veuillez réessayer.");
            }
            setQuestions(newQuestions);
            setCurrentQuestionIndex(0);
            setScore(0);
            setSelectedAnswer(null);
            setQuizState(QuizState.ACTIVE);
        } catch (err) {
            setError(err instanceof Error ? err.message : "Une erreur inconnue est survenue.");
            setQuizState(QuizState.START);
        }
    }, []);

    const handleAnswer = (answerIndex: number) => {
        if (selectedAnswer !== null) return;

        setSelectedAnswer(answerIndex);
        if (answerIndex === questions[currentQuestionIndex].correctAnswerIndex) {
            setScore(prevScore => prevScore + 1);
        }
    };

    const handleNextQuestion = () => {
        if (currentQuestionIndex < questions.length - 1) {
            setCurrentQuestionIndex(prevIndex => prevIndex + 1);
            setSelectedAnswer(null);
        } else {
            setQuizState(QuizState.FINISHED);
        }
    };

    const restartQuiz = () => {
        setQuizState(QuizState.START);
        setQuestions([]);
    };
    
    const renderContent = () => {
        switch (quizState) {
            case QuizState.LOADING:
                return <LoadingSpinner />;
            case QuizState.ACTIVE:
                return (
                    <div className="w-full flex flex-col items-center gap-6 animate-fade-in">
                        <QuestionComponent
                            question={questions[currentQuestionIndex]}
                            questionNumber={currentQuestionIndex + 1}
                            totalQuestions={questions.length}
                            onAnswer={handleAnswer}
                            selectedAnswer={selectedAnswer}
                        />
                        {selectedAnswer !== null && (
                            <Button onClick={handleNextQuestion} className="bg-slate-700 hover:bg-slate-800 text-white focus:ring-slate-400">
                                {currentQuestionIndex < questions.length - 1 ? 'Question Suivante' : 'Voir les Résultats'}
                            </Button>
                        )}
                    </div>
                );
            case QuizState.FINISHED:
                return <Results score={score} totalQuestions={questions.length} onRestart={restartQuiz} />;
            case QuizState.START:
            default:
                 return error ? <ErrorDisplay message={error} onRetry={startQuiz} /> : <StartScreen onStart={startQuiz} />;
        }
    };

    return (
        <div className="min-h-screen bg-slate-50 text-slate-800 flex flex-col items-center p-4">
            <Header />
            <main className="flex-grow flex items-center justify-center w-full">
                {renderContent()}
            </main>
        </div>
    );
};

export default App;

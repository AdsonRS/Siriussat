import React, { useState, useEffect } from 'react';
import { X, CheckCircle, XCircle, Rocket, BrainCircuit } from 'lucide-react';
import { fetchQuizQuestions } from '../services/geminiService';
import { QuizQuestion } from '../types';

interface QuizModalProps {
  isOpen: boolean;
  onClose: () => void;
}

const QuizModal: React.FC<QuizModalProps> = ({ isOpen, onClose }) => {
  const [questions, setQuestions] = useState<QuizQuestion[]>([]);
  const [loading, setLoading] = useState(false);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [score, setScore] = useState(0);
  const [showResult, setShowResult] = useState(false);
  const [selectedOption, setSelectedOption] = useState<string | null>(null);
  const [isAnswered, setIsAnswered] = useState(false);
  const [quizFinished, setQuizFinished] = useState(false);

  useEffect(() => {
    if (isOpen && questions.length === 0) {
      loadQuiz();
    }
  }, [isOpen]);

  const loadQuiz = async () => {
    setLoading(true);
    const data = await fetchQuizQuestions();
    setQuestions(data);
    setLoading(false);
    resetState();
  };

  const resetState = () => {
    setCurrentIndex(0);
    setScore(0);
    setQuizFinished(false);
    setIsAnswered(false);
    setSelectedOption(null);
  };

  const handleOptionClick = (option: string) => {
    if (isAnswered) return;
    setSelectedOption(option);
    setIsAnswered(true);
    
    if (option === questions[currentIndex].correctAnswer) {
      setScore(prev => prev + 1);
    }
  };

  const handleNext = () => {
    if (currentIndex < questions.length - 1) {
      setCurrentIndex(prev => prev + 1);
      setIsAnswered(false);
      setSelectedOption(null);
    } else {
      setQuizFinished(true);
    }
  };

  const handleRetry = () => {
    setQuestions([]); 
    loadQuiz(); 
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm animate-in fade-in duration-200">
      <div className="relative w-full max-w-2xl bg-sirius-blue border-2 border-sirius-orange rounded-2xl shadow-2xl overflow-hidden flex flex-col max-h-[90vh]">
        
        {/* Header */}
        <div className="flex justify-between items-center p-6 bg-sirius-lightBlue/30 border-b border-sirius-lightBlue">
          <div className="flex items-center gap-2 text-sirius-orange">
             <BrainCircuit size={28} />
             <h2 className="text-2xl font-bold tracking-wider">QUIZ AEROESPACIAL</h2>
          </div>
          <button 
            onClick={onClose} 
            className="p-2 hover:bg-white/10 rounded-full transition-colors text-white"
          >
            <X size={24} />
          </button>
        </div>

        {/* Content */}
        <div className="flex-1 p-6 overflow-y-auto">
          {loading ? (
            <div className="flex flex-col items-center justify-center py-20 space-y-4">
              <div className="animate-spin rounded-full h-16 w-16 border-t-4 border-b-4 border-sirius-orange"></div>
              <p className="text-xl font-medium animate-pulse">Carregando dados orbitais...</p>
            </div>
          ) : quizFinished ? (
            <div className="flex flex-col items-center justify-center py-10 text-center space-y-6">
              <Rocket size={64} className="text-sirius-orange mb-4 animate-bounce" />
              <h3 className="text-3xl font-bold">Missão Cumprida!</h3>
              <p className="text-xl text-gray-300">
                Você acertou <span className="text-sirius-orange font-bold text-2xl">{score}</span> de {questions.length} perguntas.
              </p>
              <div className="flex gap-4 mt-8">
                <button 
                  onClick={onClose}
                  className="px-6 py-3 rounded-lg border border-white/30 hover:bg-white/10 transition font-bold"
                >
                  Fechar
                </button>
                <button 
                  onClick={handleRetry}
                  className="px-6 py-3 rounded-lg bg-sirius-orange text-white hover:bg-orange-600 transition font-bold shadow-lg"
                >
                  Tentar Novamente
                </button>
              </div>
            </div>
          ) : (
            questions.length > 0 && (
              <div className="space-y-6">
                <div className="flex justify-between text-sm font-semibold text-gray-400 uppercase tracking-widest">
                  <span>Questão {currentIndex + 1} de {questions.length}</span>
                  <span>Sirius Sat</span>
                </div>
                
                <h3 className="text-xl md:text-2xl font-bold leading-relaxed">
                  {questions[currentIndex].question}
                </h3>

                <div className="space-y-3 mt-4">
                  {questions[currentIndex].options.map((option, idx) => {
                    const isSelected = selectedOption === option;
                    const isCorrect = option === questions[currentIndex].correctAnswer;
                    
                    let buttonStyle = "border-sirius-lightBlue/50 hover:bg-sirius-lightBlue/30 hover:border-sirius-orange";
                    
                    if (isAnswered) {
                      if (isCorrect) buttonStyle = "bg-green-500/20 border-green-500 text-green-200";
                      else if (isSelected) buttonStyle = "bg-red-500/20 border-red-500 text-red-200";
                      else buttonStyle = "opacity-50 border-transparent";
                    } else if (isSelected) {
                        buttonStyle = "border-sirius-orange bg-sirius-orange/10";
                    }

                    return (
                      <button
                        key={idx}
                        onClick={() => handleOptionClick(option)}
                        disabled={isAnswered}
                        className={`w-full p-4 text-left rounded-xl border-2 transition-all duration-200 flex justify-between items-center ${buttonStyle}`}
                      >
                        <span className="font-medium text-lg">{option}</span>
                        {isAnswered && isCorrect && <CheckCircle className="text-green-500" />}
                        {isAnswered && isSelected && !isCorrect && <XCircle className="text-red-500" />}
                      </button>
                    );
                  })}
                </div>

                {isAnswered && (
                   <div className="mt-4 p-4 bg-white/5 rounded-lg border-l-4 border-sirius-orange animate-in slide-in-from-bottom-2">
                     <p className="text-gray-300 text-sm">{questions[currentIndex].explanation}</p>
                   </div>
                )}
              </div>
            )
          )}
        </div>

        {/* Footer */}
        {!loading && !quizFinished && (
          <div className="p-6 border-t border-sirius-lightBlue flex justify-end">
             <button
              onClick={handleNext}
              disabled={!isAnswered}
              className={`px-8 py-3 rounded-full font-bold uppercase tracking-widest transition-all ${
                isAnswered 
                  ? 'bg-sirius-orange hover:bg-orange-600 text-white shadow-lg transform hover:-translate-y-1' 
                  : 'bg-gray-700 text-gray-400 cursor-not-allowed'
              }`}
             >
               {currentIndex === questions.length - 1 ? 'Finalizar' : 'Próxima'}
             </button>
          </div>
        )}
      </div>
    </div>
  );
};

export default QuizModal;

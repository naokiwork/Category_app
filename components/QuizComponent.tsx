'use client';

import { Question, Option } from '@/data/questions';
import { motion, AnimatePresence } from 'framer-motion';

interface QuizComponentProps {
  question: Question;
  selectedAnswer: number;
  onAnswer: (optionIndex: number) => void;
  onBack?: () => void;
  isTransitioning?: boolean;
}

export default function QuizComponent({
  question,
  selectedAnswer,
  onAnswer,
  onBack,
  isTransitioning = false,
}: QuizComponentProps) {
  const handleKeyDown = (e: React.KeyboardEvent, index: number) => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      if (!isTransitioning) {
        onAnswer(index);
      }
    }
  };

  return (
    <motion.div
      key={question.id}
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: isTransitioning ? 0 : 1, y: isTransitioning ? -20 : 0 }}
      exit={{ opacity: 0, y: -20 }}
      transition={{ duration: 0.3 }}
    >
      <div className="card mb-4 sm:mb-6 px-4 sm:px-6 md:px-10 py-5 sm:py-6 md:py-10" role="region" aria-label={`質問 ${question.id}`}>
          <h2 className="mb-4 sm:mb-6 text-lg sm:text-xl md:text-2xl lg:text-3xl font-semibold leading-relaxed" style={{ letterSpacing: '0.05em', lineHeight: '1.8' }}>
            {question.text}
          </h2>
          <fieldset className="space-y-3 sm:space-y-4" role="radiogroup" aria-label="回答選択肢">
            <legend className="sr-only">回答を選択してください</legend>
            {question.options.map((option: Option, index: number) => (
              <motion.button
                key={index}
                type="button"
                onClick={() => onAnswer(index)}
                onKeyDown={(e) => handleKeyDown(e, index)}
                disabled={isTransitioning}
                className={`option-card w-full text-left p-4 sm:p-5 min-h-[56px] sm:min-h-[60px] focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 ${
                  selectedAnswer === index ? 'selected' : ''
                } ${isTransitioning ? 'opacity-50 cursor-not-allowed' : ''}`}
                style={{ pointerEvents: isTransitioning ? 'none' : 'auto' }}
                whileHover={!isTransitioning ? { scale: 1.01, y: -2 } : {}}
                whileTap={!isTransitioning ? { scale: 0.99 } : {}}
                aria-label={`選択肢${index + 1}: ${option.text}`}
                role="radio"
                aria-checked={selectedAnswer === index}
                tabIndex={selectedAnswer === index ? 0 : -1}
              >
                <div className="flex items-start">
                  <div
                    className={`w-5 h-5 sm:w-6 sm:h-6 rounded-full border-2 mr-3 sm:mr-4 mt-0.5 flex items-center justify-center flex-shrink-0 transition-all ${
                      selectedAnswer === index
                        ? 'border-blue-600 bg-blue-600'
                        : 'border-gray-400 bg-white'
                    }`}
                    aria-hidden="true"
                  >
                    {selectedAnswer === index && (
                      <motion.div
                        className="w-2.5 h-2.5 sm:w-3 sm:h-3 rounded-full bg-white"
                        initial={{ scale: 0 }}
                        animate={{ scale: 1 }}
                        transition={{ type: 'spring', stiffness: 500 }}
                      />
                    )}
                  </div>
                  <span className="text-base sm:text-lg leading-relaxed flex-1" style={{ letterSpacing: '0.03em', lineHeight: '1.8' }}>
                    {option.text}
                  </span>
                </div>
              </motion.button>
            ))}
          </fieldset>
          
          {/* 選択済みフィードバック */}
          {selectedAnswer >= 0 && !isTransitioning && (
            <motion.div
              className="mt-3 sm:mt-4 p-2.5 sm:p-3 bg-blue-50 border border-blue-200 rounded-lg flex items-center"
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.3 }}
            >
              <svg
                className="w-4 h-4 sm:w-5 sm:h-5 text-blue-600 mr-2 flex-shrink-0"
                fill="currentColor"
                viewBox="0 0 20 20"
              >
                <path
                  fillRule="evenodd"
                  d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z"
                  clipRule="evenodd"
                />
              </svg>
              <span className="text-xs sm:text-sm text-blue-700 font-medium leading-relaxed">
                回答が選択されました。次の質問へ進みます...
              </span>
            </motion.div>
          )}
        </div>

        {onBack && !isTransitioning && (
          <motion.button
            type="button"
            onClick={onBack}
            className="btn btn-secondary w-full sm:w-auto mt-4 sm:mt-0"
            aria-label="前の質問に戻る"
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
          >
            戻る
          </motion.button>
        )}
      </motion.div>
  );
}

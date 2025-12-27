'use client';

import { Question, Option } from '@/data/questions';
import { motion, AnimatePresence } from 'framer-motion';

interface QuizComponentProps {
  question: Question;
  selectedAnswer: number;
  onAnswer: (optionIndex: number) => void;
  onBack?: () => void;
}

export default function QuizComponent({
  question,
  selectedAnswer,
  onAnswer,
  onBack,
}: QuizComponentProps) {
  return (
    <AnimatePresence mode="wait">
      <motion.div
        key={question.id}
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, y: -20 }}
        transition={{ duration: 0.3 }}
      >
        <div className="card mb-6">
          <h2 className="mb-6 text-2xl md:text-3xl font-semibold leading-relaxed" style={{ letterSpacing: '0.05em' }}>
            {question.text}
          </h2>
          <div className="space-y-3">
            {question.options.map((option: Option, index: number) => (
              <motion.button
                key={index}
                type="button"
                onClick={() => onAnswer(index)}
                className={`option-card w-full text-left p-4 ${
                  selectedAnswer === index ? 'selected' : ''
                }`}
                style={{ pointerEvents: 'auto' }}
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
              >
                <div className="flex items-center">
                  <div
                    className={`w-5 h-5 rounded-full border-2 mr-3 flex items-center justify-center flex-shrink-0 transition-all ${
                      selectedAnswer === index
                        ? 'border-blue-600 bg-blue-600'
                        : 'border-gray-400 bg-white'
                    }`}
                  >
                    {selectedAnswer === index && (
                      <motion.div
                        className="w-2 h-2 rounded-full bg-white"
                        initial={{ scale: 0 }}
                        animate={{ scale: 1 }}
                        transition={{ type: 'spring', stiffness: 500 }}
                      />
                    )}
                  </div>
                  <span className="text-lg leading-relaxed" style={{ letterSpacing: '0.03em' }}>
                    {option.text}
                  </span>
                </div>
              </motion.button>
            ))}
          </div>
        </div>

        {onBack && (
          <motion.button
            type="button"
            onClick={onBack}
            className="btn btn-secondary"
            aria-label="前の質問に戻る"
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
          >
            戻る
          </motion.button>
        )}
      </motion.div>
    </AnimatePresence>
  );
}

'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { questions } from '@/data/questions';
import { calculateCategoryDistribution } from '@/lib/algorithm';
import { CategoryResult } from '@/lib/algorithm';
import QuizComponent from '@/components/QuizComponent';
import ResultComponent from '@/components/ResultComponent';
import InfoBanner from '@/components/InfoBanner';
import PrivacyNotice from '@/components/PrivacyNotice';

export default function Home() {
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [answers, setAnswers] = useState<number[]>(Array(questions.length).fill(-1));
  const [results, setResults] = useState<CategoryResult[] | null>(null);
  const [isCalculating, setIsCalculating] = useState(false);
  const [isTransitioning, setIsTransitioning] = useState(false);

  const handleAnswer = (optionIndex: number) => {
    const newAnswers = [...answers];
    newAnswers[currentQuestion] = optionIndex;
    setAnswers(newAnswers);

    // 選択した答えが見えるように少し待つ（0.8秒）
    setTimeout(() => {
      // フェードアウト開始
      setIsTransitioning(true);

      // フェードアウトアニメーション（0.3秒）の後、次の質問へ
      setTimeout(() => {
        if (currentQuestion < questions.length - 1) {
          setCurrentQuestion(currentQuestion + 1);
          setIsTransitioning(false);
        } else {
          // 最後の質問が終わったら結果を計算
          calculateResults(newAnswers);
        }
      }, 300); // フェードアウトの時間
    }, 800); // 選択を確認する時間
  };

  const calculateResults = (finalAnswers: number[]) => {
    setIsCalculating(true);

    // 選択された系統を収集
    const selectedTypes: string[] = [];

    finalAnswers.forEach((answerIndex, questionIndex) => {
      if (answerIndex >= 0) {
        const option = questions[questionIndex].options[answerIndex];
        selectedTypes.push(option.type);
      }
    });

    // 結果を計算（少し遅延を入れて「祈りの間」を演出）
    setTimeout(() => {
      const calculatedResults = calculateCategoryDistribution(selectedTypes);
      setResults(calculatedResults);
      setIsCalculating(false);
      setIsTransitioning(false);
    }, 1000);
  };

  const handleRestart = () => {
    setCurrentQuestion(0);
    setAnswers(Array(questions.length).fill(-1));
    setResults(null);
    setIsCalculating(false);
    setIsTransitioning(false);
  };

  const handleBack = () => {
    if (currentQuestion > 0) {
      setIsTransitioning(true);
      setTimeout(() => {
        setCurrentQuestion(currentQuestion - 1);
        setIsTransitioning(false);
      }, 200);
    }
  };

  if (results) {
    return <ResultComponent results={results} onRestart={handleRestart} />;
  }

  const progressPercentage = Math.min(((currentQuestion + 1) / questions.length) * 100, 100);

  return (
    <div className="min-h-screen">
      <main className="container mx-auto px-4 sm:px-6 py-6 sm:py-8 md:py-16">
        <div className="max-w-3xl mx-auto">
          {/* ヘッダー */}
          <motion.div
            className="text-center mb-6 sm:mb-8 md:mb-12"
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <h1 className="mb-3 sm:mb-4">信条構成診断</h1>
            <p className="text-base sm:text-lg md:text-xl text-gray-700 max-w-2xl mx-auto px-2" style={{ letterSpacing: '0.03em' }}>
              10問の質問に答えて、あなたの信条構成を診断します
            </p>
          </motion.div>

          {/* 情報バナー（所要時間・データ扱い） */}
          {currentQuestion === 0 && <InfoBanner />}

          {/* プログレスバー（ろうそくの火風） */}
          <div className="mb-6 sm:mb-8 md:mb-12">
            <div className="flex items-center justify-between mb-2 px-1">
              <span className="text-xs sm:text-sm text-gray-600" style={{ letterSpacing: '0.02em' }}>
                質問 {currentQuestion + 1} / {questions.length}
              </span>
              <span className="text-xs sm:text-sm text-gray-600" style={{ letterSpacing: '0.02em' }}>
                {Math.round(progressPercentage)}%
              </span>
            </div>
            <div className="w-full bg-gray-200/50 rounded-full h-2.5 sm:h-3 overflow-hidden progress-bar">
              <motion.div
                className="h-3 rounded-full relative"
                style={{
                  background: 'linear-gradient(90deg, #FFD700, #FFA500, #FFD700)',
                  boxShadow: '0 0 10px rgba(255, 215, 0, 0.5)',
                }}
                initial={{ width: 0 }}
                animate={{ width: `${progressPercentage}%` }}
                transition={{ duration: 0.5, ease: 'easeOut' }}
              />
            </div>
          </div>

          {/* クイズコンポーネント */}
          <AnimatePresence mode="wait">
            {isCalculating ? (
              <motion.div
                key="calculating"
                className="text-center py-20"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
              >
                <motion.div
                  className="inline-block rounded-full h-16 w-16 border-4 border-blue-600 border-t-transparent mb-4"
                  animate={{ rotate: 360 }}
                  transition={{ duration: 1, repeat: Infinity, ease: 'linear' }}
                />
                <p className="mt-4 text-gray-700" style={{ letterSpacing: '0.03em' }}>
                  結果を計算中...
                </p>
                <p className="mt-2 text-sm text-gray-500" style={{ letterSpacing: '0.02em' }}>
                  しばし、祈りの時を
                </p>
              </motion.div>
            ) : (
              <QuizComponent
                key={currentQuestion}
                question={questions[currentQuestion]}
                selectedAnswer={answers[currentQuestion]}
                onAnswer={handleAnswer}
                onBack={currentQuestion > 0 && !isTransitioning ? handleBack : undefined}
                isTransitioning={isTransitioning}
              />
            )}
          </AnimatePresence>

          {/* プライバシー表示（1問目のみ） */}
          {currentQuestion === 0 && <PrivacyNotice />}
        </div>
      </main>
    </div>
  );
}

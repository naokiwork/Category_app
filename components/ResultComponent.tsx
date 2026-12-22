'use client';

import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { CategoryResult } from '@/lib/algorithm';
import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip } from 'recharts';
import { titleData, generatePersonalizedDescription } from '@/data/titles';

// 画面サイズに応じた円グラフのサイズを計算
const getChartRadius = () => {
  if (typeof window === 'undefined') return { outer: 120, inner: 60 };
  const width = window.innerWidth;
  if (width < 640) return { outer: 80, inner: 40 };
  if (width < 768) return { outer: 100, inner: 50 };
  return { outer: 120, inner: 60 };
};

interface ResultComponentProps {
  results: CategoryResult[];
  onRestart: () => void;
}

// 系統ごとの色
const getColorByLabel = (label: string): string => {
  return titleData[label]?.color || '#8B4513';
};

export default function ResultComponent({ results, onRestart }: ResultComponentProps) {
  const [mounted, setMounted] = useState(false);
  const [chartRadius, setChartRadius] = useState({ outer: 120, inner: 60 });

  useEffect(() => {
    setMounted(true);
    setChartRadius(getChartRadius());
    
    const handleResize = () => {
      setChartRadius(getChartRadius());
    };
    
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  if (!mounted) return null;

  const firstPlace = results[0];
  const secondPlace = results[1];
  const firstData = titleData[firstPlace.label];
  const secondData = secondPlace ? titleData[secondPlace.label] : null;

  // 円グラフ用データ
  const chartData = results.map(r => ({
    name: r.label,
    value: r.value,
    label: r.label,
    color: getColorByLabel(r.label),
  }));

  // ユーザーの座標を計算（1位と2位の加重平均）
  const calculateUserCoordinates = () => {
    if (!firstData) return { x: 0, y: 0 };

    let totalWeight = firstPlace.value;
    let x = firstData.coordinates.x * firstPlace.value;
    let y = firstData.coordinates.y * firstPlace.value;

    if (secondData && secondPlace) {
      totalWeight += secondPlace.value;
      x += secondData.coordinates.x * secondPlace.value;
      y += secondData.coordinates.y * secondPlace.value;
    }

    return {
      x: x / totalWeight,
      y: y / totalWeight,
    };
  };

  const userCoords = calculateUserCoordinates();

  // カスタムツールチップ
  const CustomTooltip = ({ active, payload }: any) => {
    if (active && payload && payload.length) {
      const data = payload[0].payload;
      return (
        <div className="bg-white/95 backdrop-blur-sm p-3 border border-gray-200 rounded-lg shadow-lg">
          <p className="font-semibold">{data.label || data.name}</p>
          <p className="text-blue-600">{data.value}%</p>
        </div>
      );
    }
    return null;
  };

  // パーソナライズされた解説文
  const personalizedDescription = firstData && secondData
    ? generatePersonalizedDescription(
        firstPlace.label,
        secondPlace.label,
        firstPlace.value,
        secondPlace.value
      )
    : firstData?.description || '';

  return (
    <div className="min-h-screen">
      <main className="container mx-auto px-4 sm:px-6 py-6 sm:py-8 md:py-16">
        <div className="max-w-5xl mx-auto">
          {/* ヘッダー */}
          <motion.div
            className="text-center mb-6 sm:mb-8 md:mb-12 lg:mb-16"
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <h1 className="mb-3 sm:mb-4">診断結果</h1>
            <p className="text-base sm:text-lg md:text-xl text-gray-700 px-2" style={{ letterSpacing: '0.03em' }}>
              あなたの信条構成は以下の通りです
            </p>
          </motion.div>

          {/* 称号（キャッチコピー） */}
          {firstData && (
            <motion.div
              className="card mb-6 sm:mb-8 text-center px-4 sm:px-6 md:px-10 py-5 sm:py-6 md:py-10"
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.5, delay: 0.2 }}
            >
              <div className="text-4xl sm:text-5xl md:text-6xl mb-3 sm:mb-4">{firstData.icon}</div>
              <h2 className="text-xl sm:text-2xl md:text-3xl lg:text-4xl mb-2 sm:mb-3 px-2" style={{ color: firstData.color }}>
                {firstData.title}
              </h2>
              <p className="text-sm sm:text-base md:text-lg text-gray-600 mt-3 sm:mt-4 leading-relaxed px-2" style={{ letterSpacing: '0.03em' }}>
                {personalizedDescription}
              </p>
            </motion.div>
          )}

          {/* 円グラフと二次元マップ */}
          <div className="grid md:grid-cols-2 gap-4 sm:gap-6 mb-6 sm:mb-8">
            {/* 円グラフ */}
            <motion.div
              className="card px-3 sm:px-4 md:px-6 py-4 sm:py-5 md:py-6"
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.5, delay: 0.3 }}
            >
              <h3 className="text-lg sm:text-xl md:text-2xl mb-4 sm:mb-6 text-center">信条構成の分布</h3>
              <div className="w-full relative h-[280px] sm:h-[320px] md:h-[400px]">
                <ResponsiveContainer width="100%" height="100%">
                  <PieChart>
                  <Pie
                    data={chartData}
                    cx="50%"
                    cy="50%"
                    labelLine={false}
                    label={false}
                    outerRadius={chartRadius.outer}
                    innerRadius={chartRadius.inner}
                    fill="#8884d8"
                    dataKey="value"
                    paddingAngle={3}
                  >
                      {chartData.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={entry.color} />
                      ))}
                    </Pie>
                    <Tooltip content={<CustomTooltip />} />
                  </PieChart>
                </ResponsiveContainer>
                {/* 中央に1位のアイコンを表示 */}
                {firstData && (
                  <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 text-center">
                    <div className="text-5xl mb-2">{firstData.icon}</div>
                    <div className="text-sm font-semibold" style={{ color: firstData.color }}>
                      {firstPlace.value}%
                    </div>
                  </div>
                )}
              </div>
            </motion.div>

            {/* 二次元マップ */}
            <motion.div
              className="card px-3 sm:px-4 md:px-6 py-4 sm:py-5 md:py-6"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.5, delay: 0.4 }}
            >
              <h3 className="text-lg sm:text-xl md:text-2xl mb-4 sm:mb-6 text-center">あなたの思想座標</h3>
              <div className="relative bg-gray-50 rounded-lg p-2 sm:p-3 md:p-4 h-[280px] sm:h-[320px] md:h-[400px]">
                <svg width="100%" height="100%" viewBox="-11 -11 22 22" preserveAspectRatio="xMidYMid meet">
                  {/* グリッド線 */}
                  <defs>
                    <pattern id="grid" width="2" height="2" patternUnits="userSpaceOnUse">
                      <path d="M 2 0 L 0 0 0 2" fill="none" stroke="#e5e7eb" strokeWidth="0.3" />
                    </pattern>
                  </defs>
                  <rect x="-11" y="-11" width="22" height="22" fill="url(#grid)" />
                  
                  {/* 軸 */}
                  <line x1="0" y1="-10" x2="0" y2="10" stroke="#9ca3af" strokeWidth="0.5" />
                  <line x1="-10" y1="0" x2="10" y2="0" stroke="#9ca3af" strokeWidth="0.5" />
                  
                  {/* 各系統の座標をプロット（アイコンのみ） */}
                  {Object.values(titleData).map((data) => {
                    const result = results.find(r => r.label === data.name);
                    if (!result) return null;
                    return (
                      <g key={data.name}>
                        <circle
                          cx={data.coordinates.x}
                          cy={-data.coordinates.y}
                          r="0.8"
                          fill={data.color}
                          opacity="0.5"
                          stroke={data.color}
                          strokeWidth="0.2"
                        />
                        <text
                          x={data.coordinates.x}
                          y={-data.coordinates.y - 2.2}
                          fontSize="4"
                          fill={data.color}
                          textAnchor="middle"
                          fontWeight="bold"
                        >
                          {data.icon}
                        </text>
                      </g>
                    );
                  })}

                  {/* ユーザーの座標（アイコンのみ） */}
                  <g>
                    <circle
                      cx={userCoords.x}
                      cy={-userCoords.y}
                      r="1.2"
                      fill="#FF6347"
                      stroke="#fff"
                      strokeWidth="0.5"
                    />
                    <circle
                      cx={userCoords.x}
                      cy={-userCoords.y}
                      r="1.5"
                      fill="none"
                      stroke="#FF6347"
                      strokeWidth="0.3"
                      opacity="0.6"
                    >
                      <animate
                        attributeName="r"
                        values="1.5;2.2;1.5"
                        dur="2s"
                        repeatCount="indefinite"
                      />
                      <animate
                        attributeName="opacity"
                        values="0.6;0;0.6"
                        dur="2s"
                        repeatCount="indefinite"
                      />
                    </circle>
                  </g>
                </svg>
              </div>
            </motion.div>
          </div>

          {/* 強み・注意点・次の行動 */}
          {firstData && (
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 sm:gap-6 mb-6 sm:mb-8">
              {/* 強み */}
              <motion.div
                className="card px-4 sm:px-5 md:px-6 py-4 sm:py-5 md:py-6"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.6 }}
              >
                <h3 className="text-lg sm:text-xl mb-3 sm:mb-4 flex items-center">
                  <span className="text-xl sm:text-2xl mr-2">✨</span>
                  あなたの強み
                </h3>
                <ul className="space-y-2 sm:space-y-3">
                  {firstData.strengths.map((strength, index) => (
                    <li key={index} className="text-sm sm:text-base text-gray-700 leading-relaxed" style={{ letterSpacing: '0.02em' }}>
                      • {strength}
                    </li>
                  ))}
                </ul>
              </motion.div>

              {/* 注意点 */}
              <motion.div
                className="card px-4 sm:px-5 md:px-6 py-4 sm:py-5 md:py-6"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.7 }}
              >
                <h3 className="text-lg sm:text-xl mb-3 sm:mb-4 flex items-center">
                  <span className="text-xl sm:text-2xl mr-2">⚠️</span>
                  考慮すべき点
                </h3>
                <ul className="space-y-2 sm:space-y-3">
                  {firstData.considerations.map((consideration, index) => (
                    <li key={index} className="text-sm sm:text-base text-gray-700 leading-relaxed" style={{ letterSpacing: '0.02em' }}>
                      • {consideration}
                    </li>
                  ))}
                </ul>
              </motion.div>

              {/* 次の行動 */}
              <motion.div
                className="card px-4 sm:px-5 md:px-6 py-4 sm:py-5 md:py-6"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.8 }}
              >
                <h3 className="text-lg sm:text-xl mb-3 sm:mb-4 flex items-center">
                  <span className="text-xl sm:text-2xl mr-2">📚</span>
                  次のステップ
                </h3>
                <ul className="space-y-2 sm:space-y-3">
                  {firstData.nextSteps.map((step, index) => (
                    <li key={index} className="text-sm sm:text-base text-gray-700 leading-relaxed" style={{ letterSpacing: '0.02em' }}>
                      • {step}
                    </li>
                  ))}
                </ul>
              </motion.div>
            </div>
          )}

          {/* 詳細リスト */}
          <motion.div
            className="card mb-8"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.9 }}
          >
            <h3 className="text-2xl mb-6">詳細結果</h3>
            <div className="space-y-3">
              {results.map((result, index) => {
                const data = titleData[result.label];
                return (
                  <motion.div
                    key={result.label}
                    className="flex items-center justify-between p-4 rounded-lg border border-gray-200 hover:bg-gray-50/50 transition-colors"
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.3, delay: 1.0 + index * 0.1 }}
                  >
                    <div className="flex items-center">
                      <span className="text-gray-500 mr-4 w-8 text-right text-lg">
                        {index + 1}
                      </span>
                      <span className="text-2xl mr-3">{data?.icon || '•'}</span>
                      <span className="text-lg font-medium">{result.label}</span>
                    </div>
                    <div className="flex items-center">
                      <div className="w-32 h-2 bg-gray-200 rounded-full mr-4">
                        <motion.div
                          className="h-2 rounded-full"
                          style={{
                            backgroundColor: getColorByLabel(result.label),
                          }}
                          initial={{ width: 0 }}
                          animate={{ width: `${result.value}%` }}
                          transition={{ duration: 0.8, delay: 1.1 + index * 0.1 }}
                        />
                      </div>
                      <span className="text-xl font-semibold w-16 text-right" style={{ color: getColorByLabel(result.label) }}>
                        {result.value}%
                      </span>
                    </div>
                  </motion.div>
                );
              })}
            </div>
          </motion.div>

          {/* 感謝メッセージ */}
          <motion.div
            className="text-center mb-6 sm:mb-8 px-2"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.5, delay: 1.2 }}
          >
            <p className="text-gray-600 text-base sm:text-lg leading-relaxed" style={{ letterSpacing: '0.03em' }}>
              ここまで答えてくださり、ありがとうございました。
            </p>
            <p className="text-gray-500 text-xs sm:text-sm mt-2 leading-relaxed" style={{ letterSpacing: '0.02em' }}>
              あなたの個性には価値があります。この診断結果を、自分を理解する一つの手がかりとしてお役立てください。
            </p>
          </motion.div>

          {/* アクションボタン */}
          <motion.div
            className="text-center flex flex-col gap-3 sm:gap-4 justify-center items-stretch sm:items-center px-4 sm:px-0"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.5, delay: 1.3 }}
          >
            <motion.button
              onClick={onRestart}
              className="btn btn-primary w-full sm:w-auto"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              もう一度診断する
            </motion.button>
            
            {/* SNS共有ボタン */}
            <motion.button
              onClick={() => {
                if (navigator.share) {
                  navigator.share({
                    title: `信条構成診断結果: ${firstData?.title}`,
                    text: `私は「${firstData?.title}」タイプでした！`,
                    url: window.location.href,
                  }).catch(() => {});
                } else {
                  // フォールバック: クリップボードにコピー
                  navigator.clipboard.writeText(`${firstData?.title} | 信条構成診断\n${window.location.href}`);
                  alert('結果のURLをクリップボードにコピーしました');
                }
              }}
              className="btn btn-secondary w-full sm:w-auto"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              📤 結果を共有
            </motion.button>
          </motion.div>
        </div>
      </main>
    </div>
  );
}

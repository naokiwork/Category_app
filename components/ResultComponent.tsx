'use client';

import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { CategoryResult } from '@/lib/algorithm';
import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip } from 'recharts';
import { titleData, generatePersonalizedDescription } from '@/data/titles';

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

  useEffect(() => {
    setMounted(true);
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
      <main className="container mx-auto px-4 py-8 md:py-16">
        <div className="max-w-5xl mx-auto">
          {/* ヘッダー */}
          <motion.div
            className="text-center mb-12 md:mb-16"
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <h1 className="mb-4">診断結果</h1>
            <p className="text-xl text-gray-700" style={{ letterSpacing: '0.03em' }}>
              あなたの信条構成は以下の通りです
            </p>
          </motion.div>

          {/* 称号（キャッチコピー） */}
          {firstData && (
            <motion.div
              className="card mb-8 text-center"
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.5, delay: 0.2 }}
            >
              <div className="text-6xl mb-4">{firstData.icon}</div>
              <h2 className="text-3xl md:text-4xl mb-2" style={{ color: firstData.color }}>
                {firstData.title}
              </h2>
              <p className="text-lg text-gray-600 mt-4 leading-relaxed" style={{ letterSpacing: '0.03em' }}>
                {personalizedDescription}
              </p>
            </motion.div>
          )}

          {/* 円グラフと二次元マップ */}
          <div className="grid md:grid-cols-2 gap-6 mb-8">
            {/* 円グラフ */}
            <motion.div
              className="card"
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.5, delay: 0.3 }}
            >
              <h3 className="text-2xl mb-6 text-center">信条構成の分布</h3>
              <div className="w-full relative" style={{ height: '400px' }}>
                <ResponsiveContainer width="100%" height="100%">
                  <PieChart>
                    <Pie
                      data={chartData}
                      cx="50%"
                      cy="50%"
                      labelLine={false}
                      label={({ label, value }) => value > 5 ? `${label}: ${value}%` : ''}
                      outerRadius={120}
                      innerRadius={60}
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
              className="card"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.5, delay: 0.4 }}
            >
              <h3 className="text-2xl mb-6 text-center">あなたの思想座標</h3>
              <div className="relative bg-gray-50 rounded-lg p-4" style={{ height: '400px' }}>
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
                  
                  {/* 軸ラベル */}
                  <text x="9.5" y="-8.5" fontSize="1.0" fill="#6b7280" textAnchor="middle" fontWeight="500">
                    
                  </text>
                  <text x="-9.5" y="-8.5" fontSize="1.0" fill="#6b7280" textAnchor="middle" fontWeight="500">
                    
                  </text>
                  <text x="0" y="-9.5" fontSize="1.0" fill="#6b7280" textAnchor="middle" fontWeight="500">
                  
                  </text>
                  <text x="0" y="9.5" fontSize="1.0" fill="#6b7280" textAnchor="middle" fontWeight="500">
                  
                  </text>

                  {/* 各系統の座標をプロット */}
                  {Object.values(titleData).map((data) => {
                    const result = results.find(r => r.label === data.name);
                    if (!result) return null;
                    return (
                      <g key={data.name}>
                        <circle
                          cx={data.coordinates.x}
                          cy={-data.coordinates.y}
                          r="0.6"
                          fill={data.color}
                          opacity={0.4}
                        />
                        <text
                          x={data.coordinates.x}
                          y={-data.coordinates.y - 1.8}
                          fontSize="2.5"
                          fill={data.color}
                          textAnchor="middle"
                          fontWeight="bold"
                        >
                          {data.icon}
                        </text>
                        <text
                          x={data.coordinates.x}
                          y={-data.coordinates.y + 2.2}
                          fontSize="1.8"
                          fill={data.color}
                          textAnchor="middle"
                          opacity="0.7"
                        >
                          {result.value.toFixed(1)}%
                        </text>
                      </g>
                    );
                  })}

                  {/* ユーザーの座標 */}
                  <g>
                    <circle
                      cx={userCoords.x}
                      cy={-userCoords.y}
                      r="1"
                      fill="#FF6347"
                      stroke="#fff"
                      strokeWidth="0.4"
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
                    <text
                      x={userCoords.x}
                      y={-userCoords.y - 2.5}
                      fontSize="2.2"
                      fill="#FF6347"
                      textAnchor="middle"
                      fontWeight="bold"
                    >
                      あなた
                    </text>
                  </g>
                </svg>
              </div>
            </motion.div>
          </div>

          {/* 詳細リスト */}
          <motion.div
            className="card mb-8"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.5 }}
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
                    transition={{ duration: 0.3, delay: 0.6 + index * 0.1 }}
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
                          transition={{ duration: 0.8, delay: 0.7 + index * 0.1 }}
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

          {/* アクションボタン */}
          <motion.div
            className="text-center"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.5, delay: 1 }}
          >
            <motion.button
              onClick={onRestart}
              className="btn btn-primary"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              もう一度診断する
            </motion.button>
          </motion.div>
        </div>
      </main>
    </div>
  );
}

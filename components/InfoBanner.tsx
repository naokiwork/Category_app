'use client';

export default function InfoBanner() {
  return (
    <div className="bg-blue-50/50 border border-blue-200 rounded-lg p-3 sm:p-4 mb-4 sm:mb-6">
      <div className="flex items-start space-x-2 sm:space-x-3">
        <div className="flex-shrink-0 mt-0.5">
          <svg
            className="w-4 h-4 sm:w-5 sm:h-5 text-blue-600"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
            />
          </svg>
        </div>
        <div className="flex-1 text-xs sm:text-sm text-gray-700" style={{ letterSpacing: '0.02em' }}>
          <p className="font-medium mb-1.5 sm:mb-1 leading-relaxed">
            <span className="block sm:inline-block mb-1 sm:mb-0 sm:mr-3">⏱ 所要時間：約1〜2分</span>
            <span className="block sm:inline-block">🔒 回答データは端末内のみ保存</span>
          </p>
          <p className="text-xs text-gray-600 mt-1.5 leading-relaxed">
            ※この診断は自己理解を深めるための目安です。結果は絶対的なものではありません。
          </p>
        </div>
      </div>
    </div>
  );
}


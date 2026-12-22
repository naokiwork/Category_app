'use client';

export default function PrivacyNotice() {
  return (
    <div className="mt-8 sm:mt-12 pt-6 sm:pt-8 border-t border-gray-200">
      <div className="max-w-3xl mx-auto px-4 sm:px-6">
        <h3 className="text-base sm:text-lg font-semibold mb-3 sm:mb-4 text-center">プライバシーについて</h3>
        <div className="text-xs sm:text-sm text-gray-600 space-y-2 sm:space-y-3 leading-relaxed" style={{ letterSpacing: '0.02em' }}>
          <p>
            <strong>データの取り扱い：</strong>
            この診断アプリでは、あなたの回答データは端末（ブラウザ）内のみに保存されます。サーバーに送信されることはなく、外部のサーバーやデータベースには保存されません。
          </p>
          <p>
            <strong>ログ・解析：</strong>
            匿名化されたアクセス解析（例：Cloudflare Analytics）を使用する場合がありますが、個人を特定できる情報は含まれません。
          </p>
          <p>
            <strong>利用目的：</strong>
            この診断は自己理解を深めることを目的とした娯楽・教育ツールです。結果は目安であり、絶対的なものではありません。宗教的な価値判断や特定の教派への勧誘を意図するものではありません。
          </p>
          <p className="text-xs text-gray-500 mt-4">
            お問い合わせが必要な場合は、プロジェクトのGitHubリポジトリからお願いします。
          </p>
        </div>
      </div>
    </div>
  );
}


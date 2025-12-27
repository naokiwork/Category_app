// 5つの系統名
const DENOMINATION_NAMES = [
  "カトリック系",
  "正教会系",
  "プロテスタント伝統派",
  "プロテスタント自由派",
  "ペンテコステ・聖霊派",
] as const;

export interface CategoryResult {
  label: string;
  value: number; // パーセンテージ
}

/**
 * 選択された系統のポイントから信条構成を計算
 * 新しいPythonコードのロジックを実装
 */
export function calculateCategoryDistribution(
  selectedTypes: string[]
): CategoryResult[] {
  // 5つの系統の初期ポイント（0割り防止のため1からスタート）
  const scores: Record<string, number> = {
    "カトリック系": 1,
    "正教会系": 1,
    "プロテスタント伝統派": 1,
    "プロテスタント自由派": 1,
    "ペンテコステ・聖霊派": 1,
  };

  // 選ばれた系統に10ポイント加算（他との差を劇的に広げる）
  selectedTypes.forEach((type) => {
    if (scores.hasOwnProperty(type)) {
      scores[type] += 10;
    }
  });

  // 結果の集計
  const totalPoints = Object.values(scores).reduce((sum, pt) => sum + pt, 0);
  const results: CategoryResult[] = [];

  for (const [category, points] of Object.entries(scores)) {
    const percentage = (points / totalPoints) * 100;
    results.push({
      label: category,
      value: Math.round(percentage * 10) / 10, // 小数点第1位まで
    });
  }

  // 割合の高い順にソート
  results.sort((a, b) => b.value - a.value);

  return results;
}

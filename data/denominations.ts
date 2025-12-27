// 5つの系統のマスターデータ
// V: 組織・儀礼 (V: -10 to +10), E: 体験・熱狂 (E: -10 to +10)
export interface Denomination {
  name: string;
  V: number; // 組織・儀礼 (-10 to +10)
  E: number; // 体験・熱狂 (-10 to +10)
}

export const denominations: Denomination[] = [
  { name: "カトリック系", V: 8, E: 2 }, // 強い組織、中程度の典礼
  { name: "正教会系", V: 8, E: 8 }, // 強い組織、強い神秘体験
  { name: "プロテスタント伝統派", V: 2, E: -6 }, // 中程度の組織、知性・静寂重視
  { name: "プロテスタント自由派", V: -8, E: -2 }, // 自由・民主的、社会活動重視
  { name: "ペンテコステ・聖霊派", V: -4, E: 9 }, // 自由な組織、強い霊的体験
];

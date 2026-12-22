// 5系統の称号（キャッチコピー）と解説文のマスターデータ
export interface TitleData {
  name: string;
  title: string; // 称号
  description: string; // 詳細な解説文
  strengths: string[]; // 強み
  considerations: string[]; // 注意点・考慮事項
  nextSteps: string[]; // 次の行動提案
  coordinates: {
    x: number; // 横軸：組織・伝統(-10) ↔ 自由・個人(+10)
    y: number; // 縦軸：理性・知性(-10) ↔ 神秘・体験(+10)
  };
  color: string; // 系統の色
  icon: string; // アイコン（絵文字または記号）
}

export const titleData: Record<string, TitleData> = {
  "カトリック系": {
    name: "カトリック系",
    title: "伝統を愛する静かな守護者",
    description: "あなたは長い歴史と伝統を重んじ、秩序と調和を大切にする傾向があります。教会の秘跡や典礼を通じて、静かに神の恵みを受け取ることを好みます。",
    strengths: [
      "歴史的連続性と伝統の保持力",
      "共同体の結束と秩序維持の能力",
      "儀式と典礼を通じた深い精神的体験",
    ],
    considerations: [
      "新しい考えや変化への適応に時間がかかる場合があります",
      "個人の自由な解釈よりも集団の合意を重視する傾向があります",
    ],
    nextSteps: [
      "教会史や教父たちの著作を深く学ぶ",
      "ミサや典礼の意味をより深く理解する",
      "伝統的な祈りの方法を実践する",
    ],
    coordinates: { x: 8, y: 2 }, // 組織・伝統寄り、やや理性寄り
    color: "#8B4513", // 茶色（伝統的）
    icon: "⛪",
  },
  "正教会系": {
    name: "正教会系",
    title: "古代の神秘を纏う祈り人",
    description: "あなたは古代からの神秘的な伝統に深く共鳴し、イコンや香、聖歌を通じて神との交わりを求めます。時間を超えた祈りの空間を大切にします。",
    strengths: [
      "古代からの霊的伝統との深いつながり",
      "視覚的・感覚的な礼拝体験",
      "時間を超えた祈りの実践",
    ],
    considerations: [
      "現代的な実践とのバランスが課題になることがあります",
      "個人の体験よりも伝統的な形式を重視する傾向があります",
    ],
    nextSteps: [
      "イコンの意味と歴史を学ぶ",
      "正教会の聖歌と祈りを体験する",
      "古代キリスト教の霊性を探求する",
    ],
    coordinates: { x: 8, y: 8 }, // 組織・伝統寄り、神秘・体験寄り
    color: "#FFD700", // 金色（神秘）
    icon: "🕯️",
  },
  "プロテスタント伝統派": {
    name: "プロテスタント伝統派",
    title: "真理を究める知的な開拓者",
    description: "あなたは聖書の言葉を深く学び、論理的に理解することを重視します。感情よりも知性を重んじ、静かな礼拝の中で真理を探求します。",
    strengths: [
      "聖書の深い理解と解釈の能力",
      "論理的思考と神学的探求の姿勢",
      "冷静で客観的な判断力",
    ],
    considerations: [
      "感情的な体験や直感を軽視しがちな傾向があります",
      "過度に知的なアプローチで信仰が冷たく感じられる場合があります",
    ],
    nextSteps: [
      "聖書研究と神学の学習を深める",
      "説教や神学的文献を読む",
      "静かな礼拝と瞑想の時間を持つ",
    ],
    coordinates: { x: 2, y: -6 }, // やや自由寄り、理性・知性寄り
    color: "#4169E1", // 青（知性）
    icon: "📖",
  },
  "プロテスタント自由派": {
    name: "プロテスタント自由派",
    title: "正義を求める行動する良心",
    description: "あなたは社会の不条理に目を向け、キリストの愛をもって世界を変えようとします。民主的な共同体の中で、共に行動することを大切にします。",
    strengths: [
      "社会正義への強い関心と行動力",
      "多様性を尊重し、包括的な共同体を築く能力",
      "実践的な信仰の表現",
    ],
    considerations: [
      "伝統的な教理や儀式を軽視しがちな傾向があります",
      "社会活動に偏り、個人的な霊性が薄れる場合があります",
    ],
    nextSteps: [
      "社会問題とキリスト教の関連を学ぶ",
      "ボランティア活動や社会活動に参加する",
      "多様な背景を持つ人々と対話する",
    ],
    coordinates: { x: -8, y: -2 }, // 自由・個人寄り、やや理性寄り
    color: "#32CD32", // 緑（希望・行動）
    icon: "🌱",
  },
  "ペンテコステ・聖霊派": {
    name: "ペンテコステ・聖霊派",
    title: "情熱を解き放つ霊的開拓者",
    description: "あなたは聖霊の働きを強く感じ、熱狂的な賛美や祈りを通じて神との直接的な交わりを求めます。感情を大切にし、超自然的な体験を信じます。",
    strengths: [
      "情熱的で感情豊かな信仰表現",
      "聖霊による変革と奇跡を信じる力",
      "コミュニティでの熱い交わり",
    ],
    considerations: [
      "感情に流され、冷静な判断が困難になる場合があります",
      "伝統的な教理や聖書研究を軽視しがちな傾向があります",
    ],
    nextSteps: [
      "聖霊の実について学ぶ",
      "賛美と祈りの時間を大切にする",
      "超自然的な体験とバランスを保つ",
    ],
    coordinates: { x: -4, y: 9 }, // 自由・個人寄り、神秘・体験寄り
    color: "#FF6347", // 赤（情熱）
    icon: "🔥",
  },
};

/**
 * 1位と2位の結果からパーソナライズされた解説文を生成
 */
export function generatePersonalizedDescription(
  firstPlace: string,
  secondPlace: string,
  firstValue: number,
  secondValue: number
): string {
  const first = titleData[firstPlace];
  const second = titleData[secondPlace];

  if (!first || !second) {
    return "あなたの信条構成は独特なバランスを持っています。";
  }

  // 1位が圧倒的な場合（50%以上）
  if (firstValue >= 50) {
    return `${first.description} あなたの信条は${firstPlace}の特徴が強く表れており、${first.title}としてのアイデンティティが明確です。`;
  }

  // 1位と2位が拮抗している場合
  if (secondValue >= firstValue * 0.7) {
    return `${first.description} 同時に、${secondPlace}の要素も${secondValue.toFixed(1)}%と高く、${second.name}の特徴も持ち合わせています。これは、${first.name}の伝統を大切にしながらも、${second.name}の${second.name.includes("自由") ? "自由な精神" : second.name.includes("神秘") ? "神秘的な体験" : "知的な探求"}を尊重する、バランスの取れた信条構成と言えるでしょう。`;
  }

  // 1位が優勢だが2位も無視できない場合
  return `${first.description} また、${secondPlace}の要素も${secondValue.toFixed(1)}%含まれており、${first.name}の基盤の上に${second.name}の特徴が加わった、豊かな信条構成となっています。`;
}


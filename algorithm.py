import math

# 1. ユーザーの回答（Q1~Q10の選択肢スコアを合計したものと仮定）
# 例: 伝統志向で聖書もそこそこ、神秘好き、社会貢献したい人のスコア
user_score = {"T": 4, "B": 3, "M": 4, "S": 5}

# 2. マスターデータ（上記テーブルの一部を抜粋）
denominations = [
    {"name": "カトリック", "T": 5, "B": 3, "M": 4, "S": 4},
    {"name": "改革派", "T": 3, "B": 5, "M": 1, "S": 4},
    {"name": "ペンテコステ", "T": 2, "B": 4, "M": 5, "S": 3},
    # ... 他23個分
]

# 3. 適合度計算
results = []
for d in denominations:
    # ユークリッド距離を計算（数値が小さいほど似ている）
    distance = math.sqrt(
        (user_score["T"] - d["T"])**2 +
        (user_score["B"] - d["B"])**2 +
        (user_score["M"] - d["M"])**2 +
        (user_score["S"] - d["S"])**2
    )
    
    # 距離の逆数を「重み」にする（距離0の回避のため+0.1）
    weight = 1 / (distance + 0.1)
    results.append({"name": d["name"], "weight": weight})

# 4. 合計を100%になるように正規化
total_weight = sum(r["weight"] for r in results)
final_pie_chart = []
for r in results:
    percentage = (r["weight"] / total_weight) * 100
    final_pie_chart.append({"label": r["name"], "value": round(percentage, 1)})

# 5. 上位を表示
final_pie_chart.sort(key=lambda x: x["value"], reverse=True)
print(final_pie_chart[:5]) # 上位5件
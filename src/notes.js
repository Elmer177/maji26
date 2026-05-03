import { player } from "./index.js"; 

// キーボードが押された
window.addEventListener("keydown", (event) => {
  // スペースキー以外は無視
  if (event.code!== "Space") return;

  // キーが押された瞬間の楽曲の再生位置を取得
  const inputTime = player.timer.position;

  // その時刻に最も近いビートの情報を取得
  const beat = player.findBeat(inputTime);

  if (beat) {
    // ビートの開始時刻との誤差を計算
    const diff = Math.abs(inputTime - beat.startTime);

    // コンソールに結果を表示
    console.log(`判定時刻: ${inputTime.toFixed(0)}ms`);
    console.log(`目標時刻: ${beat.startTime.toFixed(0)}ms`);
    console.log(`誤差: ${diff.toFixed(0)}ms`);

    // 簡易的な判定表示
    if (diff < 50) {
      console.log("結果: ✨ PERFECT ✨");
    } else if (diff < 150) {
      console.log("結果: GOOD");
    } else {
      console.log("結果: MISS...");
    }
  }
});
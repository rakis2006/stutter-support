import Recorder from "../components/Recorder";

function Dashboard() {
  return (
    <div style={{ padding: "40px", fontFamily: "sans-serif" }}>
      <h1>Stutter Support</h1>

      <section style={{ marginTop: "40px" }}>
        <h2>🎙 今日の録音</h2>
        <Recorder />
      </section>

      <section style={{ marginTop: "40px" }}>
        <h2>📊 話せた率</h2>
        <div
          style={{
            height: "200px",
            background: "#f3f3f3",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
          }}
        >
          グラフ表示エリア（後で実装）
        </div>
      </section>

      <section style={{ marginTop: "40px" }}>
        <h2>💬 今日のメッセージ</h2>
        <div
          style={{
            padding: "20px",
            background: "#e6f4ff",
            borderRadius: "10px",
          }}
        >
          「詰まっても、話そうとしたことが価値です。」
        </div>
      </section>
    </div>
  );
}

export default Dashboard;
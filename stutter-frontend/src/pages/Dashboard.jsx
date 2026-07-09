import Recorder from "../components/Recorder";
import { useNavigate } from "react-router-dom";

function Dashboard() {
  const navigate = useNavigate();

  const handleLogout = () => {
    localStorage.removeItem("auth");
    navigate("/");
  };

  return (
    <div style={{ padding: "40px", fontFamily: "sans-serif" }}>
      <h1>Stutter Support</h1>
      <button
        onClick={handleLogout}
        style={{ padding: "8px 12px", fontSize: "14px", marginTop: "8px" }}
      >
        Log out
      </button>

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

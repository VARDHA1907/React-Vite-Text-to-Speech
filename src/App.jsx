import { useState } from "react";

function App() {
  const [text, setText] = useState("");

  const handleSpeak = () => {
    if (text.trim() === "") {
      alert("Please enter some text!");
      return;
    }

    const utterance = new SpeechSynthesisUtterance(text);
    speechSynthesis.speak(utterance);
  };

  return (
    <div
      style={{
        height: "100vh",
        width: "100vw",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        background: "linear-gradient(135deg, #a8edea 0%, #fed6e3 100%)",
        fontFamily: "'Poppins', sans-serif",
      }}
    >
      <div
        style={{
          background: "rgba(255, 255, 255, 0.8)",
          backdropFilter: "blur(10px)",
          borderRadius: "20px",
          boxShadow: "0 8px 32px rgba(0, 0, 0, 0.1)",
          padding: "40px",
          width: "90%",
          maxWidth: "450px",
          textAlign: "center",
          color: "black",
        }}
      >
        <h1
          style={{
            fontSize: "28px",
            fontWeight: "600",
            marginBottom: "25px",
            color: "#222",
          }}
        >
          🗣️ Text to Speech
        </h1>

        <textarea
          rows="5"
          cols="40"
          placeholder="Type something here..."
          value={text}
          onChange={(e) => setText(e.target.value)}
          style={{
            width: "100%",
            padding: "15px",
            fontSize: "16px",
            borderRadius: "10px",
            border: "1px solid #ccc",
            resize: "none",
            backgroundColor: "rgba(255,255,255,0.9)",
            color: "black",
            outline: "none",
            transition: "0.3s",
          }}
          onFocus={(e) =>
            (e.target.style.border = "1px solid #007bff")
          }
          onBlur={(e) =>
            (e.target.style.border = "1px solid #ccc")
          }
        />

        <button
          onClick={handleSpeak}
          style={{
            marginTop: "20px",
            padding: "12px 25px",
            fontSize: "16px",
            borderRadius: "10px",
            cursor: "pointer",
            background: "linear-gradient(90deg, #007bff, #00c6ff)",
            color: "white",
            border: "none",
            fontWeight: "500",
            transition: "0.3s",
          }}
          onMouseOver={(e) =>
            (e.target.style.transform = "scale(1.05)")
          }
          onMouseOut={(e) =>
            (e.target.style.transform = "scale(1)")
          }
        >
          Speak
        </button>

        <p style={{ marginTop: "25px", fontSize: "14px", color: "#444" }}>
          Type any text and hear it spoken aloud ✨
        </p>
      </div>
    </div>
  );
}

export default App;

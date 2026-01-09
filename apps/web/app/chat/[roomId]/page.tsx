"use client";

export default function ChatRoomPage() {
  return (
    <div
      style={{
        height: "100vh",
        width: "100vw",
        background: "linear-gradient(135deg, #0f0f0f, #1a1a1a)",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        color: "white",
        fontFamily: "system-ui, sans-serif",
      }}
    >
      {/* Chat Card */}
      <div
        style={{
          width: "380px",
          height: "600px",
          background: "#121212",
          borderRadius: "14px",
          display: "flex",
          flexDirection: "column",
          boxShadow: "0 20px 50px rgba(0,0,0,0.6)",
          overflow: "hidden",
        }}
      >
        {/* Header */}
        <div
          style={{
            padding: "16px",
            borderBottom: "1px solid #222",
            fontWeight: "600",
            fontSize: "18px",
            textAlign: "center",
          }}
        >
          💬 Chat Room
        </div>

        {/* Messages Area */}
        <div
          style={{
            flex: 1,
            padding: "16px",
            display: "flex",
            flexDirection: "column",
            gap: "10px",
            overflowY: "auto",
          }}
        >
          {/* Incoming */}
          <div
            style={{
              alignSelf: "flex-start",
              background: "#1f1f1f",
              padding: "10px 14px",
              borderRadius: "12px",
              maxWidth: "75%",
              fontSize: "14px",
            }}
          >
            Hey 👋 Welcome to the room!
          </div>

          {/* Outgoing */}
          <div
            style={{
              alignSelf: "flex-end",
              background: "#2563eb",
              padding: "10px 14px",
              borderRadius: "12px",
              maxWidth: "75%",
              fontSize: "14px",
            }}
          >
            Thanks! Looks awesome 😄
          </div>
        </div>

        {/* Input Area */}
        <div
          style={{
            padding: "12px",
            borderTop: "1px solid #222",
            display: "flex",
            gap: "8px",
          }}
        >
          <input
            placeholder="Type a message..."
            style={{
              flex: 1,
              background: "#1f1f1f",
              border: "none",
              outline: "none",
              color: "white",
              padding: "10px 12px",
              borderRadius: "8px",
              fontSize: "14px",
            }}
          />

          <button
            style={{
              background: "#2563eb",
              border: "none",
              color: "white",
              padding: "0 16px",
              borderRadius: "8px",
              cursor: "pointer",
              fontWeight: "500",
            }}
          >
            Send
          </button>
        </div>
      </div>
    </div>
  );
}

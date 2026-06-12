import { useState, useEffect } from "react";
import { io } from "socket.io-client";

const socket = io("http://localhost:5000");

function App() {
  const [username, setUsername] = useState("");
  const [nameSubmitted, setNameSubmitted] = useState(false);

  const [message, setMessage] = useState("");
  const [messages, setMessages] = useState([]);

  // Receive messages
  useEffect(() => {
    socket.on("receive_message", (data) => {
      setMessages((prev) => [...prev, data]);
    });

    return () => {
      socket.off("receive_message");
    };
  }, []);

  // Send message
  const sendMessage = () => {
    if (message.trim() !== "") {
      socket.emit("send_message", {
        user: username,
        text: message,
        time: new Date().toLocaleTimeString(),
      });

      setMessage("");
    }
  };

  // Username screen
  if (!nameSubmitted) {
    return (
      <div
        style={{
          padding: "20px",
          textAlign: "center",
          marginTop: "100px",
        }}
      >
        <h2>Enter Your Name</h2>

        <input
          type="text"
          placeholder="Username"
          value={username}
          onChange={(e) => setUsername(e.target.value)}
          style={{
            padding: "10px",
            width: "250px",
          }}
        />

        <button
          onClick={() => username.trim() && setNameSubmitted(true)}
          style={{
            marginLeft: "10px",
            padding: "10px 15px",
          }}
        >
          Join Chat
        </button>
      </div>
    );
  }

  // Chat screen
  return (
    <div
      style={{
        maxWidth: "700px",
        margin: "20px auto",
        padding: "20px",
      }}
    >
      <h2>Real-Time Chat App</h2>
      <h4>Welcome, {username}</h4>

      {/* Messages Box */}
      <div
        style={{
          border: "1px solid #ccc",
          borderRadius: "10px",
          height: "400px",
          overflowY: "auto",
          padding: "10px",
          marginBottom: "15px",
          backgroundColor: "#f9f9f9",
        }}
      >
        {messages.length === 0 ? (
          <p>No messages yet...</p>
        ) : (
          messages.map((msg, i) => (
            <div
              key={i}
              style={{
                textAlign:
                  msg.user === username ? "right" : "left",
                marginBottom: "10px",
              }}
            >
              <div
                style={{
                  display: "inline-block",
                  padding: "10px",
                  borderRadius: "10px",
                  backgroundColor:
                    msg.user === username
                      ? "#d1e7ff"
                      : "#e5e5e5",
                  maxWidth: "70%",
                }}
              >
                <div>
                  <strong>{msg.user}</strong>
                </div>

                <div>{msg.text}</div>

                <small
                  style={{
                    color: "gray",
                    fontSize: "11px",
                  }}
                >
                  {msg.time}
                </small>
              </div>
            </div>
          ))
        )}
      </div>

      {/* Message Input */}
      <div>
        <input
          type="text"
          placeholder="Type a message..."
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          onKeyDown={(e) => {
            if (e.key === "Enter") {
              sendMessage();
            }
          }}
          style={{
            width: "75%",
            padding: "10px",
          }}
        />

        <button
          onClick={sendMessage}
          style={{
            marginLeft: "10px",
            padding: "10px 20px",
          }}
        >
          Send
        </button>
      </div>
    </div>
  );
}

export default App;
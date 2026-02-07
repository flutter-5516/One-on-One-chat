import React, { useEffect, useState } from "react";
import { socket } from "./socket.js";

const App = () => {
  const [message, setMessage] = useState([]);
  const [text, setText] = useState("");

  useEffect(() => {
    socket.on("message", (m) => setMessage((prev) => [...prev, m]));
    
    return () => {
      socket.off("message");
    };
  }, []);

  const send = (event) => {
    event.preventDefault();
    if (text.trim()) {
      socket.emit("user-message", text);
      setText("");
    }
  };
  return (
    <div>
      <h1>Chat</h1>
      <div>
        {message.map((msg, idx) => (
          <p key={idx}>{msg}</p>
        ))}
      </div>
      <form onSubmit={send}>
        <input
          type="text"
          placeholder="enter message ..."
          value={text}
          onChange={(e) => setText(e.target.value)}
        />
        <button type="submit">Send</button>
      </form>
    </div>
  );
};

export default App;

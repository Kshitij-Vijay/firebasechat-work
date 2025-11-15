import React, { useEffect, useState } from "react";
import { db, auth } from "./firebase";
import { collection, addDoc, query, orderBy, onSnapshot, where } from "firebase/firestore";

export default function Chat({ friend }) {
  const [messages, setMessages] = useState([]);
  const [msg, setMsg] = useState("");

  const myId = auth.currentUser.uid;
  const friendId = friend.id;

  useEffect(() => {
    const q = query(
      collection(db, "messages"),
      where("participants", "in", [
        [myId, friendId],
        [friendId, myId]
      ]),
      orderBy("timestamp", "asc")
    );

    const unsub = onSnapshot(q, (snap) => {
      setMessages(snap.docs.map((d) => d.data()));
    });

    return () => unsub();
  }, [friendId]);

  async function sendMessage() {
    if (!msg.trim()) return;

    await addDoc(collection(db, "messages"), {
      text: msg,
      sender: myId,
      receiver: friendId,
      participants: [myId, friendId],
      timestamp: new Date()
    });

    setMsg("");
  }

  return (
    <div style={{ flex: 1, padding: 20 }}>
      <h2>Chat with {friend.email}</h2>

      <div
        style={{
          height: 400,
          border: "1px solid #ccc",
          overflowY: "scroll",
          padding: 10,
        }}
      >
        {messages.map((m, i) => (
          <p
            key={i}
            style={{
              textAlign: m.sender === myId ? "right" : "left",
              background: m.sender === myId ? "#d3f8d3" : "#eee",
              padding: 8,
              borderRadius: 8,
              maxWidth: "60%",
              margin: "8px 0",
            }}
          >
            {m.text}
          </p>
        ))}
      </div>

      <div style={{ marginTop: 10 }}>
        <input
          value={msg}
          placeholder="Type a message..."
          onChange={(e) => setMsg(e.target.value)}
          style={{ padding: 8, width: "70%" }}
        />
        <button onClick={sendMessage}>Send</button>
      </div>
    </div>
  );
}

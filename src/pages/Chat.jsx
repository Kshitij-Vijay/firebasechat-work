import React, { useEffect, useState } from "react";
import { auth, db } from "../firebase";
import {
  signOut
} from "firebase/auth";
import {
  collection,
  addDoc,
  onSnapshot,
  query,
  orderBy,
  serverTimestamp
} from "firebase/firestore";

export default function Chat() {
  const [msg, setMsg] = useState("");
  const [messages, setMessages] = useState([]);

  useEffect(() => {
    const q = query(collection(db, "messages"), orderBy("time"));

    const unsubscribe = onSnapshot(q, (snapshot) => {
      setMessages(snapshot.docs.map((doc) => doc.data()));
    });

    return () => unsubscribe();
  }, []);

  async function sendMessage(e) {
    e.preventDefault();
    if (!msg.trim()) return;

    await addDoc(collection(db, "messages"), {
      text: msg,
      user: auth.currentUser.email,
      time: serverTimestamp()
    });

    setMsg("");
  }

  return (
    <div style={{ padding: 20 }}>
      <h2>Chat Room</h2>
      <button onClick={() => signOut(auth)}>Logout</button>

      <div
        style={{
          marginTop: 20,
          height: 400,
          overflowY: "auto",
          border: "1px solid black",
          padding: 10
        }}
      >
        {messages.map((m, i) => (
          <div key={i}>
            <strong>{m.user}: </strong>
            {m.text}
          </div>
        ))}
      </div>

      <form onSubmit={sendMessage} style={{ marginTop: 20 }}>
        <input
          style={{ width: "80%" }}
          placeholder="Type a message..."
          value={msg}
          onChange={(e) => setMsg(e.target.value)}
        />
        <button>Send</button>
      </form>
    </div>
  );
}

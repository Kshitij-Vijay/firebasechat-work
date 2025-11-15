import React, { useEffect, useState } from "react";
import { db } from "./firebase";
import { collection, getDocs } from "firebase/firestore";

export default function FriendsList({ onSelect }) {
  const [users, setUsers] = useState([]);

  useEffect(() => {
    async function load() {
      const snap = await getDocs(collection(db, "users"));
      setUsers(snap.docs.map((d) => ({ id: d.id, ...d.data() })));
    }
    load();
  }, []);

  return (
    <div style={{ width: 200, borderRight: "1px solid #ccc" }}>
      <h3>Friends</h3>
      {users.map((u) => (
        <p key={u.id} style={{ cursor: "pointer" }} onClick={() => onSelect(u)}>
          {u.email}
        </p>
      ))}
    </div>
  );
}

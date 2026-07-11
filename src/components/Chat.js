import React, { useEffect, useRef, useState } from "react";
import {
  collection,
  addDoc,
  query,
  where,
  orderBy,
  onSnapshot,
  serverTimestamp,
} from "firebase/firestore";
import { db, auth } from "../firebase-config";
import { DEFAULT_ROOMS } from "../rooms";

const messagesRef = collection(db, "messages");

const initialsFor = (name = "?") =>
  name
    .split(" ")
    .map((p) => p[0])
    .join("")
    .slice(0, 2)
    .toUpperCase();

const formatTime = (timestamp) => {
  if (!timestamp?.toDate) return "";
  return timestamp.toDate().toLocaleTimeString([], {
    hour: "2-digit",
    minute: "2-digit",
  });
};

export const Chat = ({ room, onLeaveRoom }) => {
  const [messages, setMessages] = useState([]);
  const [newMessage, setNewMessage] = useState("");
  const bottomRef = useRef(null);

  const roomMeta = DEFAULT_ROOMS.find((r) => r.name === room);

  useEffect(() => {
    const queryMessages = query(
      messagesRef,
      where("room", "==", room),
      orderBy("createdAt")
    );

    const unsubscribe = onSnapshot(queryMessages, (snapshot) => {
      const messagesArray = [];
      snapshot.forEach((doc) => {
        messagesArray.push({ ...doc.data(), id: doc.id });
      });
      setMessages(messagesArray);
    });

    return () => unsubscribe();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [room]);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (newMessage.trim() === "") return;

    await addDoc(messagesRef, {
      text: newMessage,
      createdAt: serverTimestamp(),
      user: auth.currentUser.displayName,
      photoURL: auth.currentUser.photoURL,
      uid: auth.currentUser.uid,
      room,
    });

    setNewMessage("");
  };

  return (
    <div className="chat-screen">
      <header
        className="chat-header"
        style={{ "--room-color": roomMeta?.color || "#4ECDC4" }}
      >
        <button className="back-button" onClick={onLeaveRoom} aria-label="Back to rooms">
          ←
        </button>
        <span className="chat-header-icon">{roomMeta?.icon || "💬"}</span>
        <div>
          <h2 className="chat-header-title">{room}</h2>
          <p className="chat-header-sub">{messages.length} message{messages.length !== 1 ? "s" : ""}</p>
        </div>
      </header>

      <div className="messages-list">
        {messages.length === 0 && (
          <div className="empty-room">
            <p>No messages yet.</p>
            <p>Be the first to say something in {room}.</p>
          </div>
        )}

        {messages.map((m) => {
          const isOwn = m.uid === auth.currentUser.uid;
          return (
            <div key={m.id} className={`message-row ${isOwn ? "own" : ""}`}>
              {!isOwn && (
                <div className="avatar" aria-hidden="true">
                  {m.photoURL ? (
                    <img src={m.photoURL} alt="" />
                  ) : (
                    initialsFor(m.user)
                  )}
                </div>
              )}
              <div className="bubble">
                {!isOwn && <span className="bubble-sender">{m.user}</span>}
                <span className="bubble-text">{m.text}</span>
                <span className="bubble-time">{formatTime(m.createdAt)}</span>
              </div>
            </div>
          );
        })}
        <div ref={bottomRef} />
      </div>

      <form className="message-form" onSubmit={handleSubmit}>
        <input
          type="text"
          placeholder={`Message #${room}`}
          value={newMessage}
          onChange={(e) => setNewMessage(e.target.value)}
        />
        <button type="submit" disabled={newMessage.trim() === ""}>
          Send
        </button>
      </form>
    </div>
  );
};

import React, { useState } from "react";
import { DEFAULT_ROOMS } from "../rooms";

export const RoomPicker = ({ setRoom, onSignOut }) => {
  const [customRoom, setCustomRoom] = useState("");

  const handleCustomJoin = (e) => {
    e.preventDefault();
    const trimmed = customRoom.trim();
    if (trimmed) setRoom(trimmed);
  };

  return (
    <div className="picker-screen">
      <header className="picker-header">
        <div>
          <h1 className="picker-title">Pick a room</h1>
          <p className="picker-subtitle">Jump into one of the defaults, or open your own.</p>
        </div>
        <button className="signout-link" onClick={onSignOut}>
          Sign out
        </button>
      </header>

      <div className="room-grid">
        {DEFAULT_ROOMS.map((r) => (
          <button
            key={r.id}
            className="room-card"
            style={{ "--room-color": r.color }}
            onClick={() => setRoom(r.name)}
          >
            <span className="room-card-icon">{r.icon}</span>
            <span className="room-card-name">{r.name}</span>
            <span className="room-card-desc">{r.description}</span>
          </button>
        ))}
      </div>

      <form className="custom-room-form" onSubmit={handleCustomJoin}>
        <label htmlFor="customRoom">Or open a custom room</label>
        <div className="custom-room-row">
          <input
            id="customRoom"
            type="text"
            placeholder="e.g. project-alpha"
            value={customRoom}
            onChange={(e) => setCustomRoom(e.target.value)}
          />
          <button type="submit">Enter</button>
        </div>
      </form>
    </div>
  );
};

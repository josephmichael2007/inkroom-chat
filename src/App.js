import React, { useState } from "react";
import { Auth } from "./components/Auth";
import { Chat } from "./components/Chat";
import { RoomPicker } from "./components/RoomPicker";
import { signOut } from "firebase/auth";
import { auth } from "./firebase-config";
import Cookies from "universal-cookie";
import "./App.css";

const cookies = new Cookies();

function App() {
  const [isAuth, setIsAuth] = useState(!!cookies.get("auth-token"));
  const [room, setRoom] = useState(null);

  const signUserOut = async () => {
    await signOut(auth);
    cookies.remove("auth-token");
    setIsAuth(false);
    setRoom(null);
  };

  if (!isAuth) {
    return <Auth setIsAuth={setIsAuth} />;
  }

  return (
    <div className="App">
      {room ? (
        <Chat room={room} onLeaveRoom={() => setRoom(null)} />
      ) : (
        <RoomPicker setRoom={setRoom} onSignOut={signUserOut} />
      )}
    </div>
  );
}

export default App;

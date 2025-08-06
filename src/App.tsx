import React from "react";
import "./App.css";
import WebSocketClient from "./components/WebSocketClient";

const App: React.FC = () => {
  return (
    <div>
      {/* <h1>Chat Sederhana WebSocket</h1> */}
      <WebSocketClient />
    </div>
  );
};

export default App;

import React, { useState, useEffect, useRef } from "react";

type Message = {
  from: "you" | "other";
  text: string;
};

// Komponen WebSocket untuk chat
const WebSocketClient: React.FC = () => {
  const [messages, setMessages] = useState<Message[]>([]);
  const [inputMessage, setInputMessage] = useState<string>("");
  const socketRef = useRef<WebSocket | null>(null);

  useEffect(() => {
    socketRef.current = new WebSocket("ws://localhost:8080");

    socketRef.current.onopen = () => {
      console.log("Terhubung ke server WebSocket");
    };

    socketRef.current.onmessage = (event: MessageEvent) => {
      setMessages((prevMessages) => [
        ...prevMessages,
        {
          from: "other",
          text: event.data,
        },
      ]);
    };

    socketRef.current.onclose = () => {
      console.log("Koneksi WebSocket ditutup");
    };

    return () => {
      if (socketRef.current) {
        socketRef.current.close();
      }
    };
  }, []);

  const sendMessage = () => {
    if (socketRef.current && inputMessage.trim() !== "") {
      socketRef.current.send(inputMessage);
      setMessages((prevMessages) => [
        ...prevMessages,
        { from: "you", text: inputMessage },
      ]);
      setInputMessage("");
    }
  };

  return (
    <div className="flex justify-center items-center min-h-screen bg-gray-100">
      <div className="bg-white shadow-xl rounded-lg w-96 max-w-full">
        <div className="p-4 bg-blue-800 text-white rounded-t-lg text-center">
          <h2 className="text-lg font-semibold">Chat WebSocket</h2>
        </div>

        <div className="p-4 h-96 overflow-y-scroll space-y-4 bg-gray-50">
          {messages.map((message, index) => (
            <div
              key={index}
              className={`flex ${
                message.from === "you" ? "justify-end" : "justify-start"
              }`}
            >
              <div
                className={`p-3 rounded-lg ${
                  message.from === "you"
                    ? "bg-blue-800 text-white"
                    : "bg-gray-200"
                }`}
              >
                <div className="font-semibold">
                  {message.from === "you" ? "Anda " : "Pengguna "}
                </div>
                <div className="">{message.text}</div>
              </div>
            </div>
          ))}
        </div>

        <div className="p-4 bg-gray-200 rounded-b-lg flex">
          <input
            type="text"
            value={inputMessage}
            onChange={(e) => setInputMessage(e.target.value)}
            className="flex-1 p-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-800"
            placeholder="Tulis pesan..."
          />
          <button
            onClick={sendMessage}
            className="ml-2 p-2 bg-blue-800 text-white rounded-lg hover:bg-blue-800"
          >
            Kirim
          </button>
        </div>
      </div>
    </div>
  );
};

export default WebSocketClient;

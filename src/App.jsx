import "./App.css";
import { useState } from "react";
import { ChatList } from "./components/ChatList";
import { dummyChats, dummyMessages } from "./data";

function App() {
  const [messages] = useState(dummyMessages);
  const [selectedChatId, setSelectedChatId] = useState(dummyChats[0].id);

  return (
    <div className="flex h-screen">
      <ChatList
        chats={dummyChats}
        messages={messages}
        selectedChatId={selectedChatId}
        onSelect={setSelectedChatId}
      />

      <main className="flex-1">メッセージウィンドウ</main>
    </div>
  );
}

export default App;

import { useState } from "react";
import { ChatList } from "./components/ChatList";
import { dummyChats, dummyMessages } from "./data";
import { MessageWindow } from "./components/MessageWindow";

function App() {
  const [messages] = useState(dummyMessages);
  const [selectedChatId, setSelectedChatId] = useState(dummyChats[0].id);
  const selectedChat = dummyChats.find((chat) => chat.id === selectedChatId);

  return (
    <div className="flex h-screen">
      <ChatList
        chats={dummyChats}
        messages={messages}
        selectedChatId={selectedChatId}
        onSelect={setSelectedChatId}
      />

      <MessageWindow chat={selectedChat} messages={messages[selectedChatId]} />
    </div>
  );
}

export default App;

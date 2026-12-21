import { useState } from "react";
import { ChatList } from "./components/ChatList";
import { EditModal } from "./components/EditModal";
import { MessageWindow } from "./components/MessageWindow";
import { dummyChats, dummyMessages, dummyUsers } from "./data";

function App() {
  const [messages, setMessages] = useState(dummyMessages);
  const [selectedChatId, setSelectedChatId] = useState(dummyChats[0].id);
  const selectedChat = dummyChats.find((chat) => chat.id === selectedChatId);
  const currentUser = dummyUsers.find((user) => user.id === "current");
  const [editingMessage, setEditingMessage] = useState(null);

  const handleSend = (content) => {
    const newMessage = {
      id: crypto.randomUUID(),
      content: content,
      timestamp: new Date(),
      sender: currentUser,
      isRead: true,
    };

    setMessages({
      ...messages,
      [selectedChatId]: [...messages[selectedChatId], newMessage],
    });
  };

  const handleDelete = (messageId) => {
    if (!window.confirm("このメッセージは削除しますか")) return;

    setMessages({
      ...messages,
      [selectedChatId]: messages[selectedChatId].filter(
        (message) => message.id !== messageId,
      ),
    });
  };

  const handleEdit = (newContent) => {
    setMessages({
      ...messages,
      [selectedChatId]: messages[selectedChatId].map((message) =>
        message.id === editingMessage.id
          ? { ...message, content: newContent }
          : message,
      ),
    });
    setEditingMessage(null);
  };

  return (
    <div className="flex h-screen">
      <ChatList
        chats={dummyChats}
        messages={messages}
        selectedChatId={selectedChatId}
        onSelect={setSelectedChatId}
      />

      <MessageWindow
        chat={selectedChat}
        messages={messages[selectedChatId]}
        onSend={handleSend}
        onDelete={handleDelete}
        onEdit={setEditingMessage}
      />
      {editingMessage && (
        <EditModal
          message={editingMessage}
          onSave={handleEdit}
          onClose={() => setEditingMessage(null)}
        />
      )}
    </div>
  );
}

export default App;

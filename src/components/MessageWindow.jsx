import { MessageInput } from "./MessageInput";
import { MessageItem } from "./MessageItem";

export const MessageWindow = ({ chat, messages, onSend, onDelete, onEdit }) => {
  return (
    <main className="flex flex-1 flex-col">
      <header className="border-b border-gray-200 p-4">
        <h2 className="font-bold">{chat.name}</h2>
        <p className="text-xs text-gray-500">個人チャット</p>
      </header>
      <div className="flex-1 space-y-3 overflow-y-auto p-4">
        {messages.map((message) => (
          <MessageItem
            key={message.id}
            message={message}
            onDelete={onDelete}
            onEdit={onEdit}
          />
        ))}
      </div>
      <MessageInput onSend={onSend} />
    </main>
  );
};

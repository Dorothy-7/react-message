import { ChatListItem } from "./ChatListItem";

export const ChatList = ({ chats, messages, selectedChatId, onSelect }) => {
  return (
    <aside className="flex w-80 flex-col border-r border-gray-200">
      <h1 className="p-4 text-lg font-bold">チャット</h1>
      <ul className="flex-1 overflow-y-auto">
        {chats.map((chat) => (
          <ChatListItem
            key={chat.id}
            chat={chat}
            lastMessage={messages[chat.id].at(-1)}
            isSelected={chat.id === selectedChatId}
            onSelect={onSelect}
          />
        ))}
      </ul>
    </aside>
  );
};

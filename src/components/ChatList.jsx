import React from "react";
import { ChatListItem } from "./ChatListItem";

export const ChatList = ({ chats }) => {
  return (
    <aside className="w-80 border-r border-gray-200">
      <ul>
        {chats.map((chat) => (
          <ChatListItem key={chat.id} chat={chat} />
        ))}
      </ul>
    </aside>
  );
};

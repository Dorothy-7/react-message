import React from "react";

export const ChatListItem = ({ chat }) => {
  const avatar_url = chat.participants[0].avatar;

  return (
    <li className="flex items-center p-3 gap-3">
      <img src={avatar_url} alt="" className="h-10 w-10 rounded-full" />
      <span className="font-semibold">{chat.name}</span>
    </li>
  );
};

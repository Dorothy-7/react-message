import { format } from "date-fns";

export const ChatListItem = ({ chat, lastMessage, isSelected, onSelect }) => {
  const avatar_url = chat.participants[0].avatar;

  let summary = "メッセージはありません";

  if (lastMessage) {
    const prefix = lastMessage.sender.id === "current" ? "あなた: " : "";
    summary = prefix + lastMessage.content;
  }

  return (
    <li>
      <button
        type="button"
        onClick={() => onSelect(chat.id)}
        className={`flex w-full items-center gap-3 p-3 text-left hover:bg-gray-100 ${
          isSelected ? "bg-blue-50" : ""
        }`}
      >
        <img src={avatar_url} alt="" className="h-10 w-10 rounded-full" />
        <div className="min-w-0 flex-1">
          <div className="flex items-baseline justify-between">
            <span className="font-semibold">{chat.name}</span>
            {lastMessage && (
              <span className="text-xs text-gray-500">
                {format(lastMessage.timestamp, "HH:mm")}
              </span>
            )}
          </div>
          <p className="truncate text-sm text-gray-500">{summary}</p>
        </div>
      </button>
    </li>
  );
};

import { format } from "date-fns";

export const MessageItem = ({ message, onDelete, onEdit }) => {
  const isMine = message.sender.id === "current";

  return (
    <div className={`flex items-end gap-2 ${isMine ? "flex-row-reverse" : ""}`}>
      <img
        src={message.sender.avatar}
        alt=""
        className="h-8 w-8 rounded-full"
      />
      <div
        className={`flex max-w-2/3 flex-col ${isMine ? "items-end" : "items-start"}`}
      >
        <div
          className={`${isMine ? "bg-blue-500 text-white" : "bg-gray-200 text-gray-800"} rounded-lg p-2`}
        >
          <div className="flex items-baseline justify-between gap-4 text-xs">
            <span className="font-semibold">
              {isMine ? "あなた" : message.sender.name}
            </span>
            <span className="opacity-70">
              {format(message.timestamp, "HH:mm")}
            </span>
          </div>
          <p className="whitespace-pre-wrap">{message.content}</p>
        </div>
        {isMine && (
          <div className="mt-1 flex gap-3 text-xs">
            <button
              type="button"
              onClick={() => onDelete(message.id)}
              className="text-red-500 hover:underline"
            >
              削除
            </button>
            <button
              type="button"
              onClick={() => onEdit(message)}
              className="text-gray-500 hover:underline"
            >
              編集
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

import { useState } from "react";

export const MessageInput = ({ onSend }) => {
  const [text, setText] = useState("");
  const handleSubmit = () => {
    if (text.trim() === "") return;
    onSend(text.trim());
    setText("");
  };

  const handleKeyDown = (e) => {
    if (e.key === "Enter" && !e.shiftKey && !e.nativeEvent.isComposing) {
      e.preventDefault();
      handleSubmit();
    }
  };

  return (
    <div className="flex items-end gap-2 border-t border-gray-200 p-4">
      <textarea
        rows={2}
        placeholder="メッセージを入力してください"
        value={text}
        onChange={(e) => setText(e.target.value)}
        onKeyDown={handleKeyDown}
        className="flex-1 resize-none rounded-lg border p-2 border-gray-300 focus:outline-none"
      />
      <button
        type="button"
        onClick={handleSubmit}
        disabled={text.trim() === ""}
        className="rounded-lg bg-blue-500 px-4 py-2 text-white hover:bg-blue-600 disabled:opacity-50"
      >
        送信
      </button>
    </div>
  );
};

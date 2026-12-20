import { useState } from "react";

export const EditModal = ({ message, onSave, onClose }) => {
  const [text, setText] = useState(message.content);

  const handleSave = () => {
    if (text.trim() === "") return;
    onSave(text.trim());
  };

  return (
    <div className="fixed inset-0 flex items-center justify-center bg-black/50">
      <div className="w-96 rounded-lg bg-white p-4">
        <h2 className="mb-4 text-lg font-bold">メッセージを編集</h2>
        <textarea
          rows={4}
          value={text}
          onChange={(e) => setText(e.target.value)}
          className="w-full resize-none rounded-lg border border-gray-300 p-2 focus:outline-none"
        />

        <div className="mt-4 flex justify-end gap-2">
          <button
            type="button"
            onClick={onClose}
            className="rounded-md border border-gray-300 px-4 py-2 hover:bg-gray-100"
          >
            キャンセル
          </button>

          <button
            type="button"
            onClick={handleSave}
            disabled={text.trim() === ""}
            className="rounded-md bg-blue-500 px-4 py-2 text-white hover:bg-blue-600 disabled:opacity-50"
          >
            保存
          </button>
        </div>
      </div>
    </div>
  );
};

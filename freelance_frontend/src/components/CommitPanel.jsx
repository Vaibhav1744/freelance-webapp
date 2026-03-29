import { useState } from "react";

const CommitPanel = ({ onCommit }) => {
  const [message, setMessage] = useState("");

  return (
    <div className="w-64 bg-[#1e1e1e] text-white p-3 border-l">

      <h2 className="text-sm mb-2 text-gray-400">COMMIT</h2>

      <textarea
        value={message}
        onChange={(e) => setMessage(e.target.value)}
        placeholder="Commit message"
        className="w-full p-2 bg-[#252526] text-white mb-2"
      />

      <button
        onClick={() => onCommit(message)}
        className="w-full bg-green-600 p-2 rounded"
      >
        Commit
      </button>

    </div>
  );
};

export default CommitPanel;
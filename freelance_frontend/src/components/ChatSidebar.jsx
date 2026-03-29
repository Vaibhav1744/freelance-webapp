import React from "react";

const ChatSidebar = ({ conversations, onSelect }) => {

  return (

    <div className="w-1/3 border-r overflow-y-auto">

      <h2 className="text-xl font-bold p-4 border-b">
        Conversations
      </h2>

      {conversations.map(conv => (

        <div
          key={conv.jobId + conv.userId}
          onClick={() => onSelect(conv)}
          className="p-4 cursor-pointer hover:bg-gray-100 border-b"
        >

          <p className="font-semibold">
            {conv.jobTitle}
          </p>

          <p className="text-sm text-gray-500">
            {conv.userEmail}
          </p>

        </div>

      ))}

    </div>

  );
};

export default ChatSidebar;
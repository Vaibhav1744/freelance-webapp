const EditorTabs = ({ openFiles, active, setActive }) => {
  return (
    <div className="flex bg-[#252526] text-white">

      {openFiles.map((f) => (
        <div
          key={f.id}
          onClick={() => setActive(f)}
          className={`px-4 py-2 cursor-pointer ${
            active?.id === f.id ? "bg-[#1e1e1e]" : ""
          }`}
        >
          {f.name}
        </div>
      ))}

    </div>
  );
};

export default EditorTabs;
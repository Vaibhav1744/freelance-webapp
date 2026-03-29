const Sidebar = ({ files, onSelect }) => {
  return (
    <div className="w-64 bg-[#1e1e1e] text-gray-300 h-full p-2">

      <h2 className="text-sm mb-2 text-gray-400">EXPLORER</h2>

      {files.map((f) => (
        <div
          key={f.id}
          onClick={() => onSelect(f)}
          className="p-2 hover:bg-[#2a2d2e] cursor-pointer rounded"
        >
          📄 {f.name}
        </div>
      ))}
    </div>
  );
};

export default Sidebar;
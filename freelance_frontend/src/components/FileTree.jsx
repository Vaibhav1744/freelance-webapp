const FileTree = ({ files, onSelect }) => {
  return (
    <div>
      {files.map((f) => (
        <div
          key={f.id}
          onClick={() => onSelect(f)}
          className="p-2 cursor-pointer hover:bg-gray-200"
        >
          {f.name}
        </div>
      ))}
    </div>
  );
};

export default FileTree;
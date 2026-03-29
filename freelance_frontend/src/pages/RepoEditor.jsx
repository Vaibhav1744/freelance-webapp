import { useEffect, useState, useRef } from "react";
import { useParams } from "react-router-dom";
import axiosInstance from "../services/axiosInstance";
import Editor from "@monaco-editor/react";
import toast from "react-hot-toast";

import {
  FiFile,
  FiFolder,
  FiPlay,
  FiSave,
  FiUpload,
  FiFolderPlus,
} from "react-icons/fi";

const RepoEditor = () => {
  const { id } = useParams();

  const [files, setFiles] = useState([]);
  const [activeFile, setActiveFile] = useState(null);
  const [codeMap, setCodeMap] = useState({});
  const [commits, setCommits] = useState([]);
  const [message, setMessage] = useState("");
  const [output, setOutput] = useState("");

  const [outputHeight, setOutputHeight] = useState(150);
  const isDragging = useRef(false);

  const taskId = 101;

  useEffect(() => {
    loadFiles();
    loadCommits();
  }, [id]);

  // ================= LOAD =================
  const loadFiles = async () => {
    try {
      const res = await axiosInstance.get(`/api/files/${id}`);
      setFiles(res.data || []);

      const first = res.data.find(f => f.type === "FILE");
      if (first) openFile(first);
    } catch (err) {
      console.error(err);
      toast.error("Failed to load files");
    }
  };

  const loadCommits = async () => {
    try {
      const res = await axiosInstance.get(`/api/commits/${id}`);
      setCommits(res.data || []);
    } catch (err) {
      console.error(err);
    }
  };

  // ================= TREE =================
  const buildTree = (files) => {
    const tree = {};
    files.forEach(file => {
      const parts = file.path.split("/").filter(Boolean);
      let curr = tree;

      parts.forEach((p, i) => {
        if (!curr[p]) curr[p] = i === parts.length - 1 ? file : {};
        curr = curr[p];
      });
    });

    return tree;
  };

  const renderTree = (node) => {
    return Object.entries(node).map(([key, value]) => {
      if (value.id) {
        return (
          <div key={value.id} className="pl-4 flex justify-between items-center group">
            <span
              onClick={() => openFile(value)}
              className="flex items-center gap-1 px-2 py-1 rounded hover:bg-gray-700 cursor-pointer"
            >
              <FiFile /> {value.name}
            </span>

            <button
              onClick={() => deleteFile(value.id)}
              className="text-red-400 text-xs opacity-0 group-hover:opacity-100"
            >
              ✕
            </button>
          </div>
        );
      }

      return (
        <div key={key} className="pl-2">
          <div className="flex items-center gap-1 text-gray-400">
            <FiFolder /> {key}
          </div>
          {renderTree(value)}
        </div>
      );
    });
  };

  // ================= FILE =================
  const openFile = (file) => {
    setActiveFile(file);

    setCodeMap(prev => ({
      ...prev,
      [file.id]: file.contentUrl || ""
    }));
  };

  const updateCode = (val) => {
    if (!activeFile) return;

    setCodeMap(prev => ({
      ...prev,
      [activeFile.id]: val
    }));
  };

  // 🔥 SAVE (FIXED)
  const saveFile = async () => {
    if (!activeFile) return;

    try {
      await axiosInstance.put(`/api/files/${activeFile.id}`, {
        name: activeFile.name,
        type: activeFile.type,
        path: activeFile.path,
        contentUrl: codeMap[activeFile.id] || "",
        repository: { id }
      });

      toast.success("Saved to cloud ☁️");
      loadFiles();
    } catch (err) {
      console.error(err);
      toast.error("Save failed");
    }
  };

  // CREATE FILE
  const createNewFile = async () => {
    const name = prompt("Enter file path (src/App.js)");
    if (!name) return;

    try {
      await axiosInstance.post("/api/files", {
        name: name.split("/").pop(),
        type: "FILE",
        path: name, // 🔥 FIXED (no slash)
        contentUrl: "",
        repository: { id }
      });

      toast.success("File created");
      loadFiles();
    } catch (err) {
      console.error(err);
      toast.error("Create failed");
    }
  };

  // CREATE FOLDER
  const createFolder = async () => {
    const name = prompt("Enter folder path (src/utils)");
    if (!name) return;

    try {
      await axiosInstance.post("/api/files", {
        name: name.split("/").pop(),
        type: "FOLDER",
        path: name, // 🔥 FIXED
        contentUrl: "",
        repository: { id }
      });

      toast.success("Folder created");
      loadFiles();
    } catch (err) {
      console.error(err);
      toast.error("Folder failed");
    }
  };

  // DELETE
  const deleteFile = async (fileId) => {
    await axiosInstance.delete(`/api/files/${fileId}`);
    toast.success("Deleted");
    loadFiles();
  };

  // UPLOAD
  const uploadFile = async (e) => {
    const file = e.target.files[0];
    const content = await file.text();

    const path = prompt("Enter path (src/App.js)");
    if (!path) return;

    try {
      await axiosInstance.post("/api/files", {
        name: file.name,
        type: "FILE",
        path: path, // 🔥 FIXED
        contentUrl: content,
        repository: { id }
      });

      toast.success("Uploaded");
      loadFiles();
    } catch (err) {
      console.error(err);
      toast.error("Upload failed");
    }
  };

  // ================= RUN =================
  const getLang = (name) => {
    const ext = name?.split(".").pop();

    if (ext === "py") return "python";
    if (ext === "java") return "java";
    if (ext === "cpp") return "cpp";

    return "javascript";
  };

  const runCode = async () => {
    const res = await axiosInstance.post("/api/code/run", {
      sourceCode: codeMap[activeFile.id],
      language: getLang(activeFile.name),
      input: "",
    });

    setOutput(res.data.output || res.data.error);
  };

  // ================= COMMIT =================
  const handleCommit = async () => {
    if (!message.trim()) return;

    const snapshot = JSON.stringify(codeMap);

    await axiosInstance.post(`/api/commits/${id}`, null, {
      params: { message, snapshot, taskId }
    });

    setMessage("");
    loadCommits();
    toast.success("Committed");
  };

  // ================= RESIZE =================
  const startDrag = () => (isDragging.current = true);
  const stopDrag = () => (isDragging.current = false);

  const handleMouseMove = (e) => {
    if (!isDragging.current) return;

    const newHeight = window.innerHeight - e.clientY;
    if (newHeight > 80 && newHeight < 400) {
      setOutputHeight(newHeight);
    }
  };

 const downloadRepo = async () => {
  try {
    const res = await axiosInstance.get(
      `/api/commits/download/${id}`, // ✅ FIXED
      { responseType: "blob" }
    );

    const url = window.URL.createObjectURL(new Blob([res.data]));
    const link = document.createElement("a");

    link.href = url;
    link.setAttribute("download", `repo-${id}.zip`);
    document.body.appendChild(link);
    link.click();

  } catch (err) {
    console.error(err);
    toast.error("Download failed");
  }
};

  useEffect(() => {
    window.addEventListener("mousemove", handleMouseMove);
    window.addEventListener("mouseup", stopDrag);

    return () => {
      window.removeEventListener("mousemove", handleMouseMove);
      window.removeEventListener("mouseup", stopDrag);
    };
  }, []);

  return (
    <div className="flex h-screen bg-[#1e1e1e] text-gray-200 overflow-hidden">

      {/* LEFT */}
      <div className="w-64 bg-[#252526] p-2 overflow-auto">
        <div className="flex gap-2 mb-3 flex-wrap">
          <button className="btn-green" onClick={createNewFile}>
            <FiFile /> File
          </button>

          <button className="btn-blue" onClick={createFolder}>
            <FiFolderPlus /> Folder
          </button>

          <button
            onClick={downloadRepo}
            className="bg-blue-600 text-white px-4 py-2 rounded"
            >
            Download Repo
          </button>

          <label className="btn-purple cursor-pointer">
            <FiUpload />
            <input type="file" hidden onChange={uploadFile} />
          </label>
        </div>

        {renderTree(buildTree(files))}
      </div>

      {/* CENTER */}
      <div className="flex-1 flex flex-col overflow-hidden">

        <div className="flex gap-2 p-2 bg-[#333] border-b border-gray-700">
          <button className="btn-green" onClick={saveFile}>
            <FiSave /> Save
          </button>

          <button className="btn-yellow" onClick={runCode}>
            <FiPlay /> Run
          </button>
        </div>

        <Editor
          key={activeFile?.id}
          height="100%"
          theme="vs-dark"
          value={activeFile ? codeMap[activeFile.id] || "" : ""}
          onChange={updateCode}
        />

        <div
          className="h-1 bg-gray-700 cursor-row-resize"
          onMouseDown={startDrag}
        />

        <div
          style={{ height: outputHeight }}
          className="bg-black border-t border-gray-700 overflow-auto"
        >
          <div className="text-xs text-gray-400 p-1 border-b">Output</div>

          <pre className="text-green-400 p-2 whitespace-pre-wrap">
            {output || "Run your code..."}
          </pre>
        </div>

      </div>

      {/* RIGHT */}
      <div className="w-72 bg-[#252526] p-3 overflow-auto">
        <textarea
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          className="w-full p-2 text-black"
          placeholder="Commit message"
        />

        <button className="btn-blue w-full mt-2" onClick={handleCommit}>
          Commit
        </button>

        <div className="mt-3 space-y-2">
          {commits.map(c => (
            <div key={c.id} className="bg-[#2d2d2d] p-2 rounded">
              📝 {c.message}
            </div>
          ))}
        </div>
      </div>

    </div>
  );
};

export default RepoEditor;
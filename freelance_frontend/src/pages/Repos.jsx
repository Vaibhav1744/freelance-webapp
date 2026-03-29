import { useEffect, useState } from "react";
import { repoApi } from "../services/repoApi";
import { useNavigate } from "react-router-dom";

const Repos = () => {
  const [repos, setRepos] = useState([]);
  const [name, setName] = useState("");

  const navigate = useNavigate();

  useEffect(() => {
    loadRepos();
  }, []);

  const loadRepos = async () => {
    const res = await repoApi.getRepos();
    setRepos(res.data);
  };

  const createRepo = async () => {
    await repoApi.createRepo(name);
    setName("");
    loadRepos();
  };

  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold mb-4">Repositories</h1>

      <div className="flex gap-2 mb-4">
        <input
          value={name}
          onChange={(e) => setName(e.target.value)}
          className="border p-2"
          placeholder="Repo name"
        />
        <button onClick={createRepo} className="bg-blue-500 text-white px-4">
          Create
        </button>
      </div>

      {repos.map((r) => (
        <div
          key={r.id}
          onClick={() => navigate(`/repo/${r.id}`)}
          className="p-3 border mb-2 cursor-pointer hover:bg-gray-100"
        >
          {r.name}
        </div>
      ))}
    </div>
  );
};

export default Repos;
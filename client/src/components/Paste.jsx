import React, { useEffect, useState } from "react";
import { NavLink } from "react-router-dom";
import { useNavigate } from "react-router-dom";

const Paste = () => {
  const [pastes, setPastes] = useState([]);
  const [searchTerm, setSearchTerm] = useState("");
  const navigate = useNavigate();
  // Fetch all notes from MongoDB
  useEffect(() => {
    async function fetchPastes() {
      try {
        const response = await fetch("http://localhost:3500/api/notes");
        const data = await response.json();
        setPastes(data);
      } catch (err) {
        console.error("Error fetching pastes:", err);
      }
    }

    fetchPastes();
  }, []);

  // Delete a paste
  async function handleDelete(id) {
    try {
      await fetch(`http://localhost:3500/api/notes/${id}`, {
        method: "DELETE",
      });
      alert("Paste Deleted Successfully!");
      // Remove from UI
      setPastes((prev) => prev.filter((p) => p._id !== id));
    } catch (err) {
      console.error("Error deleting:", err);
    }
  }

  // Filter search results
  const filterData = pastes.filter((paste) =>
    paste.title?.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div>
      <input
        className="p-2 rounded-2xl min-w-[600px] mt-5"
        type="search"
        placeholder="search paste"
        value={searchTerm}
        onChange={(e) => setSearchTerm(e.target.value)}
      />

      <div className="flex flex-col gap-5 mt-5">
        {filterData.length > 0 &&
          filterData.map((paste) => (
            <div className="border p-5 rounded-xl" key={paste._id}>
              <div className="text-4xl font-bold">{paste.title}</div>

              <div className="mt-2 text-white-700 whitespace-pre-line">
                {paste.content}
              </div>

              <div className="flex flex-row gap-4 place-content-evenly pt-5">
                {/* EDIT using pasteId in URL */}
                <button
                  onClick={() => navigate(`/?pasteId=${paste._id}`)}
                  className="px-3 py-1 border rounded-xl"
                >
                  Edit
                </button>

                {/* VIEW PAGE */}
                <NavLink to={`/pastes/${paste._id}`}>
                  <button className="px-3 py-1 border rounded-xl">View</button>
                </NavLink>

                {/* DELETE */}
                <button
                  onClick={() => handleDelete(paste._id)}
                  className="px-3 py-1 border rounded-xl text-red-600"
                >
                  Delete
                </button>

                {/* COPY */}
                <button
                  onClick={() => {
                    navigator.clipboard.writeText(paste.content);
                    alert("Copied to clipboard!");
                  }}
                  className="px-3 py-1 border rounded-xl"
                >
                  Copy
                </button>

                {/* SHARE (Later you can add) */}
                <button
                  className="px-3 py-1 border rounded-xl"
                  onClick={() => {
                    const subject = encodeURIComponent(
                      paste.title || "My Paste"
                    );
                    const body = encodeURIComponent(paste.content || "");

                    window.open(
                      `https://mail.google.com/mail/?view=cm&fs=1&to=&su=${subject}&body=${body}`,
                      "_blank"
                    );
                  }}
                >
                  Share
                </button>
              </div>

              <div className="pt-5 text-sm text-gray-500">
                {new Date(paste.createdAt).toLocaleString()}
              </div>
            </div>
          ))}
      </div>
    </div>
  );
};

export default Paste;

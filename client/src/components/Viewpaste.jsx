import React, { useEffect, useState } from "react";
import { useParams,useNavigate } from "react-router-dom";

const ViewPaste = () => {
  const { id } = useParams();
  const [note, setNote] = useState(null);
  const navigate = useNavigate();

  useEffect(() => {
    async function fetchNote() {
      try {
        const res = await fetch(`http://localhost:3500/api/notes/${id}`);
        const data = await res.json();
        setNote(data);
      } catch (err) {
        console.error("Error loading note:", err);
      }
    }

    fetchNote();
  }, [id]);

  if (!note) return <div className="p-5 text-xl">Loading...</div>;

  return (
   <div className="max-w-5xl mx-auto mt-10 p-10 shadow-md rounded-2xl bg-[#1e1e1e]">

      {/* Title */}
      <h1 className="text-3xl font-semibold mb-5 border-b pb-3">
        {note.title}
      </h1>

      {/* Content Box */}
      <pre className="whitespace-pre-wrap  text-lg leading-relaxed p-6 rounded-xl border border-neutral-700 text-white">
        {note.content}
      </pre>

      {/* Footer */}
      <div className="mt-6 text-sm text-gray-500">
        Created on: {new Date(note.createdAt).toLocaleString()}
      </div>

      {/* Back Button */}
      <button
        onClick={() => navigate("/pastes")}
        className="mt-6 px-4 py-2 border rounded-xl hover:bg-gray-100 transition"
      >
        ← Back
      </button>
    </div>
  );
};

export default ViewPaste;
